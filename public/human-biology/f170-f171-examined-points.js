/* F170 and F171 lessons for points that OCR examined in January and June 2026 and no Learn lesson taught (added 23 December 2026).
   F170: micrometres and nanometres; the capsule; the male reproductive system from the side; the regions of the spinal cord.
   F171: three functions of antibodies; comparing results with a normal range, and uncertainty; growth charts.
   Contexts and numbers are our own. Evidence: docs/HUMAN_BIOLOGY_EXAM_EVIDENCE.md. */
(function () {
  "use strict";
  if (!window.KeystoneGapLessons) return;
  const F = window.KeystoneGapFigure, hb = "/human-biology/";
  window.KeystoneGapLessons([
    { k: "f170/1.1.2.units", p: "1.1.2", t: "How do we compare sizes and find the volume of a cell?",
      g: "Convert micrometres to nanometres, compare two sizes, and calculate the volume and the surface area to volume ratio of a cell.",
      h: ["1 micrometre (µm) = 1000 nanometres (nm). Use the same unit before you compare two sizes.", "To find how many times larger, divide the larger size by the smaller size.", "For a round cell, halve the diameter to find the radius first. A smaller cell has a larger surface area to volume ratio."],
      s: [
        ["i", "units", "Two units for very small things", [
          "A micrometre (µm) is one thousandth of a millimetre. Cells are measured in micrometres. A red blood cell is about 7 µm across.",
          "A nanometre (nm) is one thousandth of a micrometre. So 1 µm = 1000 nm. Viruses and ribosomes are measured in nanometres. A ribosome is about 25 nm across.",
          "To change µm into nm, multiply by 1000. For example, 7 µm = 7000 nm. To change nm into µm, divide by 1000."]],
        ["c", "convert", "A mitochondrion is 0.5 µm wide. What is its width in nm?", "500 nm",
          [["50 nm", "This multiplies by 100. There are 1000 nm in 1 µm."], ["5000 nm", "This multiplies by 10 000. There are 1000 nm in 1 µm."], ["0.0005 nm", "This divides by 1000. A nanometre is smaller, so the number must be larger."]],
          "0.5 × 1000 = 500, so 0.5 µm = 500 nm.", "How many nanometres are there in one micrometre?"],
        ["i", "compare", "How many times larger?", [
          "A bacterial cell is 3 µm long. A virus is 150 nm across. The numbers cannot be compared yet, because the units are different.",
          "Step 1: put both sizes in nanometres. 3 × 1000 = 3000, so the bacterial cell is 3000 nm long.",
          "Step 2: divide the larger size by the smaller size. 3000 divided by 150 is 20. The bacterial cell is 20 times larger. This answer has no unit, because it is a comparison."]],
        ["c", "times", "A human cell is 20 µm across. A virus is 100 nm across. How many times larger is the human cell?", "200 times",
          [["0.2 times", "This divides 20 by 100. Change 20 µm into nm first."], ["20 times", "This uses 1 µm = 100 nm. There are 1000 nm in 1 µm."], ["2000 times", "This uses 1 µm = 10 000 nm. There are 1000 nm in 1 µm."]],
          "20 µm = 20 000 nm. Then 20 000 divided by 100 is 200.", "Put both sizes in nanometres first."],
        ["i", "volume", "The volume of a round cell", [
          "Some cells, such as an egg cell, are almost the shape of a ball (a sphere). You can calculate the volume of a sphere with this equation, where r is the radius and π is 3.14:",
          "Volume = ⟦4|3⟧ × π × r³",
          "A cell has a diameter of 10 µm. Step 1: halve the diameter to find the radius. The radius is 5 µm.",
          "Step 2: work out r³. This means 5 × 5 × 5 = 125.",
          "Step 3: put the numbers into the equation.",
          "Volume = ⟦4|3⟧ × 3.14 × 125",
          "Volume = 523 µm³, to the nearest whole number. The unit is µm³, because this is a volume.",
          "Write every step. Your working can earn marks even if the final answer is wrong. Use the same steps with the equation for another shape, or for a surface area."]],
        ["c", "volume-check", "A round cell has a diameter of 8 µm. What is its volume, to the nearest whole number? Use π = 3.14.", "268 µm³",
          [["2144 µm³", "This uses the diameter, 8. The equation needs the radius."], ["67 µm³", "This uses 4 × 4. The equation has r³, so use 4 × 4 × 4."], ["201 µm³", "This leaves out ⟦4|3⟧."]],
          "The radius is 4 µm, and 4 × 4 × 4 = 64. Volume = ⟦4|3⟧ × 3.14 × 64 = 268 µm³.", "Halve the diameter first."],
        ["i", "shapes", "Cells and tissues with other shapes", [
          "Not every cell is round. Cells that line the small intestine are almost rectangular blocks. Rod-shaped bacteria are almost cylinders. Use the equation for the shape.",
          "Volume of a block = length × width × height",
          "Volume of a cylinder = π × r² × length",
          "Example: a cell is 25 µm long, 8 µm wide and 6 µm high.",
          "Volume = 25 × 8 × 6 = 1200 µm³",
          "A block has six faces, in three equal pairs. To find its surface area, calculate the area of each face, and then add all six.",
          "Two faces are 25 × 8, two are 25 × 6 and two are 8 × 6.",
          "Surface area = 400 + 300 + 96 = 796 µm²"]],
        ["c", "shapes-check", "A cube of liver tissue is 3 mm long, 3 mm wide and 3 mm high. What are its volume and surface area?", "27 mm³ and 54 mm²",
          [["9 mm³ and 54 mm²", "This is the area of one face, 3 × 3. For the volume, multiply by the height as well."], ["27 mm³ and 9 mm²", "This surface area counts only one face. A cube has six faces."], ["54 mm³ and 27 mm²", "The two values are the wrong way round. The volume is 3 × 3 × 3."]],
          "Volume = 3 × 3 × 3 = 27 mm³. Each face is 3 × 3 = 9 mm², and there are six faces, so the surface area is 54 mm².", "How many faces does a cube have? What is the area of one face?"],
        ["i", "ratio", "Surface area to volume ratio", [
          "Substances enter a cell through its surface. A small cell has a large surface area for its volume, so substances can diffuse in and out quickly. You can show this with a ratio. For a round cell, use this equation:",
          "Surface area = 4 × π × r²",
          "Example: a cell has a radius of 2 µm.",
          "Surface area = 4 × 3.14 × 2 × 2 = 50.2 µm²",
          "r³ = 2 × 2 × 2 = 8",
          "Volume = ⟦4|3⟧ × 3.14 × 8",
          "Volume = 33.5 µm³",
          "Ratio = ⟦50.2|33.5⟧ = 1.5",
          "The ratio is 1.5 : 1. For a cell with a radius of 5 µm, the ratio is only 0.6 : 1."]],
        ["c", "ratio-check", "Cell A has a surface area to volume ratio of 3 : 1. Cell B has a ratio of 0.5 : 1. What does this show?", "Cell A has more surface for its volume.",
          [["Cell A is larger than cell B.", "A smaller cell has a larger ratio."], ["Cell B can exchange substances faster for its size.", "Cell B has less surface for its volume, so exchange is slower for its size."], ["Cell B has no surface area.", "The ratio compares two values. It does not mean that one is zero."]],
          "The first number is larger for cell A, so it has more surface area for each unit of volume. It is the smaller cell.", "What does the first number in the ratio stand for?"],
        ["w", "units-written", "A white blood cell is 12 µm across. A bacterial toxin molecule is 6 nm across. Calculate how many times larger the white blood cell is. Show your working.",
          ["12 × 1000 = 12 000 nm.", "12 000 divided by 6.", "2000 times larger."],
          "12 µm = 12 × 1000 = 12 000 nm. 12 000 divided by 6 = 2000. The white blood cell is 2000 times larger.", "Start by changing 12 µm into nm."]
      ] },
    { k: "f170/4.1.1.capsule", p: "4.1.1", t: "What is the outermost layer of some bacteria?",
      g: "Name the layers around a bacterial cell in order and describe the capsule.",
      h: ["Some bacteria have a capsule, also called a slime layer.", "The capsule is outside the cell wall.", "From the outside in: capsule, cell wall, cell membrane."],
      s: [
        ["i", "layers", "The layers around a bacterial cell", [
          "All bacteria have a cell membrane, and most have a cell wall outside it. The wall contains peptidoglycan. Some bacteria have one more layer, outside the wall. This is the capsule, or slime layer.",
          "The capsule is a layer of slimy material. It helps to stop the cell from drying out and makes it harder for white blood cells to engulf the bacterium. It also helps some bacteria to stick to surfaces."],
          [F(hb + "f170-bacterial-capsule.svg", 300, 300, "A bacterium cut lengthways. From the outside in, the labelled layers are the capsule, the cell wall and the cell membrane. A loop of DNA is in the middle.", "The capsule is the outermost layer. In a Gram-negative bacterium there is also an outer membrane, which is not shown here.")]],
        ["c", "outermost", "A bacterium has a capsule. Which list gives its layers in order from the outside in?", "Capsule, cell wall, cell membrane.",
          [["Cell wall, capsule, cell membrane.", "The capsule is outside the cell wall."], ["Cell membrane, cell wall, capsule.", "This is the order from the inside out."], ["Capsule, cell membrane, cell wall.", "The cell membrane is inside the cell wall."]],
          "The capsule is the outermost layer, and the cell membrane is next to the cytoplasm.", "Which layer would you reach first from the outside?"],
        ["i", "missing", "Which layer is missing?", [
          "Diagrams that compare Gram-positive and Gram-negative bacteria often show only the wall and the membranes. They leave out the capsule, because not all bacteria have one.",
          "If a question asks for a layer that is missing from a diagram, first name the layers that you can see. Then ask what could be outside them."]],
        ["c", "function", "How can a capsule help a bacterium to survive in the body?", "It makes the cell harder to engulf.",
          [["It releases energy for the cell.", "Respiration releases energy. The capsule does not."], ["It contains the cell's genetic material.", "The DNA is in the cytoplasm."], ["It makes proteins for the cell.", "Ribosomes make proteins."]],
          "White blood cells engulf bacteria. A slimy capsule makes this harder.", "What do phagocytes do to bacteria?"],
        ["w", "capsule-written", "A diagram of a bacterium shows a cell membrane and a thick layer of peptidoglycan. Name one other layer that could be outside these, and give one of its functions.",
          ["Capsule or slime layer.", "It protects the cell from drying out, or makes it harder to engulf, or helps it to stick to surfaces."],
          "The capsule (slime layer) could be outside the cell wall. It makes the bacterium harder for white blood cells to engulf.", "The peptidoglycan is the cell wall. What can be outside the wall?"]
      ] },
    { k: "f170/3.3.1.male", p: "3.3.1", t: "What does the male reproductive system look like from the side?",
      g: "Identify the parts of the male reproductive system in a side view and trace the route of sperm.",
      h: ["Sperm mature in the epididymis, a coiled tube on the back of the testis.", "The vas deferens (sperm duct) carries sperm from the epididymis.", "The urethra leads out of the body. The ureters carry urine from the kidneys to the bladder."],
      s: [
        ["i", "side", "A view from the side", [
          "The testis makes sperm. The epididymis is a long coiled tube that curves along the back of the testis. Sperm mature and are stored there.",
          "The vas deferens is a tube that leaves the lower end of the epididymis. It goes up into the body, loops over the bladder and comes down behind it. You can also write ‘sperm duct’.",
          "The seminal vesicle and the prostate add fluid to the sperm. The mixture is semen. It leaves the body through the urethra."],
          [F(hb + "f170-male-side-view.svg", 340, 340, "A simplified side view with the front of the body on the left. Labels name the vas deferens, bladder, seminal vesicle, prostate, epididymis, testis and urethra. The vas deferens runs from the epididymis up and over the bladder.", "Simplified side view, not to scale. The front of the body is on the left. There are two testes, but only one is shown.")]],
        ["c", "tube", "In a side view, a tube runs from the epididymis up and over the bladder. Name this tube.", "Vas deferens",
          [["Urethra", "The urethra leads out of the body through the penis."], ["Ureter", "A ureter carries urine from a kidney to the bladder."], ["Seminal vesicle", "The seminal vesicle is a gland behind the bladder. It adds fluid to the sperm."]],
          "The vas deferens, or sperm duct, carries sperm from the epididymis.", "Which tube carries sperm away from the testis?"],
        ["i", "route", "The route of sperm", [
          "Follow the route from start to finish: testis, epididymis, vas deferens, urethra.",
          "Three names look alike. The urethra is the tube that leads out of the body. A ureter joins a kidney to the bladder. The vas deferens carries sperm. To choose the right name, look at where the tube starts and where it ends."]],
        ["c", "back", "A curved structure lies along the back of the testis. Name this structure.", "Epididymis",
          [["Prostate", "The prostate is below the bladder, inside the body."], ["Seminal vesicle", "The seminal vesicle is behind the bladder, inside the body."], ["Vas deferens", "The vas deferens is the tube that leaves this structure."]],
          "The epididymis curves along the back of the testis. Sperm mature there.", "Where do sperm go when they leave the testis?"],
        ["w", "male-written", "Describe the route of sperm from the place where they are made to the outside of the body.",
          ["Made in the testis.", "Mature or are stored in the epididymis.", "Travel along the vas deferens (sperm duct).", "Leave through the urethra."],
          "Sperm are made in the testis. They mature in the epididymis, and then travel along the vas deferens. They leave the body through the urethra.", "There are four parts to name, in order."]
      ] },
    { k: "f170/3.2.2.cord", p: "3.2.2", t: "What can you see in a slice across the spinal cord?",
      g: "Identify grey matter, white matter, the central canal and the meninges in a transverse section.",
      h: ["Grey matter is the H shape in the middle. It contains the cell bodies of neurones.", "White matter is around it. It contains axons, many with myelin.", "The central canal is a small space that contains cerebrospinal fluid. The meninges are the layers around the cord."],
      s: [
        ["i", "regions", "Four things to find", [
          "A transverse section (TS) cuts across the spinal cord. Start at the centre and work outwards.",
          "The central canal is the small hole in the middle. It contains cerebrospinal fluid (CSF). Around it is the grey matter, which has the shape of a letter H or a butterfly. It contains the cell bodies of neurones.",
          "The white matter is outside the grey matter. It contains the axons that carry impulses up and down the cord. Many of the axons have a myelin sheath, which looks pale. The meninges are the protective layers around the whole cord."],
          [F(hb + "f170-cord-regions.svg", 310, 300, "A round slice across the spinal cord. Labels name the grey matter, which is an H shape in the middle, the white matter around it, the central canal at the centre and the meninges on the outside.", "Transverse section of the spinal cord. The back of the body is at the top. The space between the meninges and the cord contains cerebrospinal fluid.")]],
        ["c", "h-shape", "In a slice across the spinal cord, what is the H-shaped region?", "Grey matter",
          [["White matter", "White matter is around the outside of the H shape."], ["Central canal", "The central canal is the small hole in the centre."], ["Meninges", "The meninges are the layers around the whole cord."]],
          "The grey matter has the shape of an H. It contains the cell bodies of neurones.", "Which region contains the cell bodies?"],
        ["i", "names", "Name the structure, not what is in it", [
          "The central canal is a structure. Cerebrospinal fluid is the liquid inside it. If a label line points to the hole in the middle, write ‘central canal’, not ‘cerebrospinal fluid’.",
          "The central canal joins the ventricles, which are the fluid-filled spaces in the brain. So the same fluid moves through the brain and the spinal cord. This is why a sample taken from the lower back can show signs of disease in the brain."]],
        ["c", "hole", "A label line points to the small hole in the centre of the slice. Which name should you write?", "Central canal",
          [["Cerebrospinal fluid", "This is the liquid inside the hole. The label needs the name of the structure."], ["Ventricle", "The ventricles are spaces in the brain, not in the spinal cord."], ["Grey matter", "The grey matter is the tissue around the hole."]],
          "The central canal is the space. Cerebrospinal fluid is the liquid that it contains.", "Name the space, not the liquid."],
        ["w", "cord-written", "Compare the positions and the contents of grey matter and white matter in the spinal cord.",
          ["Grey matter is in the middle, but white matter is around the outside.", "Grey matter contains cell bodies of neurones.", "White matter contains axons, many with myelin."],
          "Grey matter is in the middle of the cord, but white matter is around the outside. Grey matter contains the cell bodies of neurones, but white matter contains axons, and many of these have myelin.", "Write about position first, and then contents."]
      ] },
    { k: "f171/3.1.antibodies", p: "a3", t: "How do antibodies help to destroy pathogens?",
      g: "Use diagrams to explain neutralisation, opsonisation and complement activation.",
      h: ["Neutralisation: antibodies stop a virus or toxin from binding to body cells.", "Opsonisation: antibodies coat a pathogen, so a macrophage can engulf it more easily.", "Complement activation: antibodies start a reaction that makes pores in the pathogen, so it bursts."],
      s: [
        ["i", "neutralise", "Function 1: neutralisation", [
          "Antibodies are proteins made by plasma cells. Each antibody binds to one kind of antigen. What happens next depends on the target.",
          "A virus must bind to a receptor on a body cell before it can enter. Antibodies bind to the virus and cover the parts that it uses. The virus can no longer bind to the cell, so it cannot enter. Antibodies can stop a toxin in the same way. This is neutralisation."],
          [F(hb + "f171-antibody-neutralise.svg", 300, 200, "Antibodies are joined to the spikes on every side of a virus. The virus is not touching the receptors on the body cell below it.", "Neutralisation. The antibodies are in the way, so the virus cannot bind to a receptor.")]],
        ["c", "toxin", "Antibodies bind to a bacterial toxin. How does this protect body cells?", "The toxin cannot bind to the cells.",
          [["The toxin is made into an antibody.", "The antibody binds to the toxin. It does not change it into an antibody."], ["The cells make a thicker membrane.", "The antibodies act on the toxin, not on the membrane of the body cells."], ["The cells become memory cells.", "Memory cells come from lymphocytes. They do not protect cells in this way."]],
          "The antibodies cover the part of the toxin that would bind to a cell.", "What must a toxin do before it can harm a cell?"],
        ["i", "opsonise", "Function 2: opsonisation", [
          "Antibodies can coat a whole pathogen. A macrophage has receptors that bind to antibodies, so it can hold on to a coated pathogen. It then engulfs and digests the pathogen more easily. This is opsonisation.",
          "The antibody does not kill the pathogen by itself. It marks the pathogen for the macrophage."],
          [F(hb + "f171-antibody-opsonise.svg", 320, 258, "Antibodies hold the antigens on a bacterium. Receptors on a large macrophage hold the antibodies, and the macrophage reaches round the bacterium. Labels name the antibody, antigen, pathogen, receptor and macrophage.", "Opsonisation. The macrophage engulfs a pathogen that is coated with antibodies.")]],
        ["i", "complement", "Function 3: complement activation", [
          "Complement proteins are always in the blood plasma. When antibodies are bound to a pathogen, they can activate these proteins.",
          "The complement proteins join together and make a pore in the membrane of the pathogen. Water enters through the pore, and the cell bursts. This is called lysis."],
          [F(hb + "f171-antibody-complement.svg", 300, 200, "Antibodies are joined to the membrane of a pathogen. Between them, complement proteins form a pore. A wavy arrow shows water entering through the pore.", "Complement activation. Water enters through the pore, so the pathogen swells and bursts.")]],
        ["c", "pores", "A diagram shows antibodies on a bacterium and pores in its membrane. What happens to the bacterium?", "It is lysed, because water enters.",
          [["It is engulfed by a plasma cell.", "Plasma cells make antibodies. They do not engulf bacteria."], ["It is stopped from binding to a cell.", "That is neutralisation. Here the diagram shows pores."], ["It divides, because nutrients enter.", "The pores destroy the bacterium. They do not feed it."]],
          "Complement proteins make the pores. Water enters, and the bacterium bursts.", "What moves through a hole in the membrane?"],
        ["w", "antibody-written", "A person has antibodies against a bacterium and against its toxin. Explain three ways in which these antibodies can protect the person.",
          ["Antibodies bind to the toxin, so it cannot bind to or enter body cells.", "Antibodies coat the bacterium, so a macrophage can engulf it.", "Antibodies activate complement, which makes pores and lyses the bacterium."],
          "Antibodies bind to the toxin, so the toxin cannot bind to body cells. Antibodies also coat the bacterium, so that a macrophage can engulf it. They can activate complement proteins as well. These make pores in the membrane, so the bacterium is lysed.", "Use one sentence for each function. Say what the antibody binds to, and what happens next."]
      ] },
    { k: "f171/4.1.ranges", p: "a4", t: "How do you compare a test result with the normal range?",
      g: "Use a normal range to support a decision about a patient, and state the uncertainty of a reading.",
      h: ["A normal range gives the values found in most healthy people.", "Compare: say ‘higher than’ or ‘lower than’, and give both numbers.", "Resolution is the smallest change an instrument can show. Use the stated uncertainty when interpreting a reading."],
      s: [
        ["i", "range", "Compare, do not only describe", [
          "A normal range gives the values found in most healthy people. The table shows blood test results for two fictional women. One of them has anaemia. This means that her blood carries less oxygen than normal.",
          "‘Patient A has a haemoglobin of 92 g/L’ only describes a result. A reader cannot tell if it is high or low. A comparison does tell them: ‘Patient A’s haemoglobin is 92 g/L, which is lower than the normal range of 120 to 150 g/L.’",
          "You can also compare the two patients: ‘Patient A’s haemoglobin is lower than patient B’s.’"], null,
          { caption: "Blood test results for two fictional women (simplified normal ranges)", head: ["Test", "Normal range", "Patient A", "Patient B"], rows: [["Haemoglobin (g/L)", "120 to 150", "92", "131"], ["Red blood cells (10¹²/L)", "3.8 to 4.8", "3.1", "4.4"], ["White blood cells (10⁹/L)", "4.0 to 11.0", "6.2", "13.8"]] }],
        ["c", "reason", "Which reason best supports the choice of patient A as the woman with anaemia?", "Her red blood cell count is lower than the normal range.",
          [["Her red blood cell count is 3.1, as the table shows.", "This describes the result. It does not compare it with anything."], ["Her white blood cell count is lower than patient B’s.", "This is true, but it is not evidence of anaemia. Her white cell count is normal."], ["Her results are worse than the results of patient B.", "This is too vague. Name the test, and compare the values."]],
          "The reason names the test and compares the result with the normal range.", "Which answer compares the right test with the normal range?"],
        ["i", "values", "Normal values for most adults", [
          "Many exam questions give you the normal range. Some do not, so learn the values in this table.",
          "The BMI limits are lower for people from some ethnic groups. A normal peak flow depends on age, height and sex, so a patient’s reading is compared with their own best reading."],
          null, { caption: "Normal values for most adults", head: ["Normal value", "Outside this range"], rows: [
            ["Blood pressure: 90/60 to 120/80 mmHg", "A clinic reading of 140 mmHg systolic or 90 mmHg diastolic or higher is raised. Repeated measurements, usually at home or with a daytime monitor, help establish whether the pressure stays high."],
            ["BMI: 18.5 to 24.9 kg/m²", "Below 18.5 is underweight. 25 to 29.9 is overweight. 30 or more is obese."],
            ["Oxygen saturation: 95 to 100%", "A lower value means that the blood carries less oxygen."],
            ["Body temperature: about 37 °C", "Below 35 °C is hypothermia. 38 °C or more is a fever."]] }],
        ["c", "cold-room", "A woman is found in a very cold room. Her body temperature is 34.1 °C. What does this show?", "She has hypothermia.",
          [["She has a fever.", "A fever is a high temperature, 38 °C or more."], ["Her temperature is normal.", "A normal body temperature is about 37 °C."], ["She has hypertension.", "Hypertension is high blood pressure. It is not measured with a thermometer."]],
          "A body temperature below 35 °C is hypothermia. She needs urgent treatment.", "Compare 34.1 °C with 35 °C and 37 °C."],
        ["i", "limits", "What a result cannot show", [
          "A result outside the normal range does not prove that a person has a disease. Some healthy people have results just outside it. A doctor also uses symptoms and other tests.",
          "Patient B’s white blood cell count is higher than the normal range. This could be a sign of an infection, but the table does not show which one."]],
        ["i", "uncertainty", "The uncertainty of a reading", [
          "A thermometer may display tenths of a degree. That is its resolution. Its uncertainty tells you how far a reading might be from the true temperature.",
          "A digital thermometer shows 37.2 °C, then 37.6 °C, then 37.3 °C. The manufacturer gives an uncertainty of ± 0.2 °C under these conditions. A reading of 37.2 °C therefore indicates a temperature between 37.0 and 37.4 °C.",
          "The range is different. It is the highest reading minus the lowest reading: 37.6 − 37.2 = 0.4 °C. The range shows how much the readings vary."]],
        ["c", "scale", "A scale reads 62.4 kg. Its uncertainty is one display step in either direction. The display changes in 0.1 kg steps. What uncertainty should you record?", "± 0.1 kg",
          [["± 0.5 kg", "This would be five display steps. The stated uncertainty is one step."], ["± 62.6 kg", "This is a mass close to the reading. The uncertainty is the possible difference from that reading."], ["± 1 kg", "One kilogram is ten display steps on this scale."]],
          "The stated uncertainty is one step above or below the reading, giving ± 0.1 kg.", "How large is one display step?"],
        ["w", "range-written", "Use the table to explain which woman is more likely to have an infection. Give a comparison in your answer.",
          ["Patient B.", "Her white blood cell count is 13.8, which is higher than the normal range of 4.0 to 11.0.", "Patient A’s count of 6.2 is within the normal range."],
          "Patient B is more likely to have an infection. Her white blood cell count of 13.8 × 10⁹/L is higher than the normal range of 4.0 to 11.0. Patient A’s count of 6.2 is within the normal range.", "White blood cells help to fight infection. Whose count is outside the range?"]
      ] },
    { k: "f171/4.2.1.growth", p: "4.2.1", t: "What does a growth chart tell us about a child’s health?",
      g: "Read values from percentile lines and explain what a fall across the lines could mean.",
      h: ["The 50th percentile is the middle: half of children of that age weigh less.", "A child who follows one line is growing steadily, even on a low line.", "To explain a fall, say what happened and then give a possible reason."],
      s: [
        ["i", "read", "Reading the lines", [
          "A growth chart shows how children of the same age and sex usually grow. Each line is a percentile. On the 15th percentile, 15 in every 100 children of that age weigh less, and 85 weigh more. The 50th percentile is the middle.",
          "To read the typical weight at 18 months, find 18 on the age axis. Go up to the 50th percentile line. Then go across to the weight axis. The answer is about 11 kg. Check that you are on the correct line."],
          [F(hb + "f171-growth-percentiles.svg", 306, 370, "Five rising lines show the 3rd, 15th, 50th, 85th and 97th percentiles of weight for boys from birth to 24 months. Black dots show one child. He is on the 85th percentile at 6 months, at 8.9 kilograms, and on the 15th percentile at 12 months, at 8.6 kilograms.", "Weight of boys from birth to 24 months (simplified lines, for practice only). The black dots show Leo, a fictional child.")]],
        ["c", "line", "Use the chart. Which percentile line is Leo on at 6 months?", "85th",
          [["8.9 kg", "This is Leo’s weight. The question asks for the percentile line."], ["50th", "The 50th percentile is about 8 kg at 6 months. Leo is above it."], ["97th", "The 97th percentile is almost 10 kg at 6 months. Leo is below it."]],
          "At 6 months, Leo’s dot is on the 85th percentile line.", "Find 6 months. Which line goes through the dot?"],
        ["i", "explain", "Explaining a change", [
          "A low percentile is not a problem by itself. Some healthy children are small. A child who stays near the same line is growing steadily.",
          "A fall across the lines is more important. Leo’s weight was on the 85th percentile at 6 months. At 12 months it is on the 15th. He has also lost 0.3 kg.",
          "‘Explain’ needs a reason as well. Leo may not be feeding properly. He may have an illness, or a problem with digesting food. He may be neglected. The chart does not show which reason is correct, so a health professional needs to find out more."]],
        ["c", "steady", "Mia’s weight is on the 15th percentile at 6, 12 and 18 months. What does this suggest?", "She is small, but she is growing steadily.",
          [["She has lost weight since she was 6 months old.", "Her weight has increased. The 15th percentile line rises with age."], ["She weighs 15% of the normal weight for her age.", "A percentile is a position among other children. It is not a percentage of a weight."], ["She has a disease that has stopped her growth.", "She has followed the same line, so her growth has not stopped."]],
          "Mia stays on the same line, and the line rises. So she is gaining weight at a steady rate.", "Does the 15th percentile line go up or down with age?"],
        ["w", "growth-written", "Use the chart to describe the change in Leo’s weight between 6 and 12 months. Suggest one reason for it.",
          ["Leo lost weight, or his weight fell from 8.9 kg to 8.6 kg, or he fell from the 85th to the 15th percentile.", "A reason, such as not feeding properly, an illness, a problem digesting food, or neglect."],
          "Leo’s weight fell from the 85th to the 15th percentile, and he lost 0.3 kg. He may have an illness that stops him from absorbing food properly.", "One mark is for the change. The other mark is for a possible reason."]
      ] }
  ]);
})();
