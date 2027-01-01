/* OCR F173 3.2.2 (ICP-MS, AES, AAS), 3.4 (separating techniques) and 3.5.3 (biosensors).
   Diagrams and graphs are drawn for these lessons; graph data are invented for teaching.
   Level 3 drafts for teacher review. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons, FK = window.KeystoneHumanFlowKit, T = window.KeystoneHumanTeaching;
  if (!L || !FK || !T) return;
  const docsSrc = "/terms/";
  const fig = (src, width, height, alt, caption) => ({ src: "/assets/" + src, width, height, alt, caption, source: docsSrc, credit: "Drawn for Narajos", licence: "Used by the author", licenceUrl: docsSrc, changes: "Original figure" });
  const place = id => { let h = 7; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 9973; return h; };
  const choice = (kit, id, stem, correct, wrong, explain, hint, review) => ({ type: "ask", id, q: kit.mc(id, "Choose", stem, place(id) % (wrong.length + 1), correct, wrong, explain, [hint], review) });
  const written = (id, stem, points, model, hint) => ({ type: "ask", id, heading: "Try it yourself", q: T.written(stem, points, model, [hint]) });
  function build(key, title, goal, explain, takeHome, steps) {
    L[key] = { title, goal, revision: 1, practice: "a3", explain, takeHome };
    const kit = FK.begin(key);
    kit.finish(steps(kit, explain));
  }

  build("f173/3.2.2.instruments", "How can instruments identify and measure ions?",
    "Explain how AAS, AES and ICP-MS work, choose between them and weigh their advantages and limits for diagnosis.",
    ["Atomic absorption spectroscopy (AAS) sends light from a lamp through a flame holding atoms of the sample. The lamp is chosen for one element. The more atoms of that element there are, the more light is absorbed. Atomic emission spectroscopy (AES) heats the atoms so strongly that they give out light. The colour (wavelength) identifies the element and the intensity at a chosen wavelength can be compared with standards to estimate concentration.",
     "Inductively coupled plasma mass spectrometry (ICP-MS) uses a plasma, a gas so hot that it turns atoms into ions. The instrument separates ions by their mass-to-charge ratio (m/z) and detects them. For singly charged ions, a larger mass gives a larger m/z. It can measure many elements in one run and can detect very tiny amounts, such as traces of lead in blood.",
     "In these examples, the instrument receives a liquid sample. Solid tissue can be prepared as a solution. AAS is cheaper and simple but usually measures one element at a time. AES suits ions such as sodium, potassium and lithium in blood. ICP-MS is the most sensitive, but it is expensive, needs trained staff and is easily affected by contamination."],
    ["AAS: light absorbed by atoms. AES: light given out by hot atoms. ICP-MS: ions separated by mass-to-charge ratio.",
     "ICP-MS is the most sensitive and measures many elements at once, but costs the most.",
     "Choose by the ion, how little there is, how many elements are needed and the cost."],
    (kit, e) => [
      { type: "input", key: "principles", heading: "Three ways to measure ions", paragraphs: [e[0], e[1]], photos: () => [fig("diagram-bank/ion-instruments-three-ways.svg", 360, 475,
        "Three instruments. In atomic absorption a lamp shines through atoms and less light reaches the detector. In atomic emission hot atoms give out light to a detector. In ICP-MS a plasma produces ions for separation by mass-to-charge ratio.",
        "AAS measures light absorbed, AES measures light given out, and ICP-MS separates ions by mass-to-charge ratio. The diagram assumes singly charged ions.")] },
      choice(kit, "which-absorbs", "Which technique measures how much light from a lamp is absorbed by atoms?", "Atomic absorption spectroscopy.",
        [["Atomic emission spectroscopy.", "AES measures light given out by hot atoms, with no lamp passing light through."], ["Mass spectrometry with a plasma.", "ICP-MS separates ions by mass-to-charge ratio; it does not measure absorbed light."]],
        "In AAS the atoms absorb light from the lamp, and more absorption means more of the element.", "Which name contains the word for taking light in?", "Revisit the first paragraph."),
      { type: "input", key: "choosing", heading: "Choosing a technique", paragraphs: [e[2], "For a concentration, use standards measured under the same conditions. For example, if 1 and 3 mg/L standards give signals of 10 and 30 units on a straight calibration line, a signal of 20 corresponds to 2 mg/L. A blank containing the reagents helps reveal background signal or contamination.", "These methods report elements. Detecting iron alone does not tell you whether the original sample contained iron(II) or iron(III)."] },
      choice(kit, "trace-metals", "A laboratory must measure several metals present in tiny amounts in one blood sample. Which is best?", "ICP-MS, sensitive and multi-element.",
        [["AAS, as one lamp covers all the metals.", "Each AAS lamp is for one element, so several metals need several runs."], ["A flame test, judged by eye.", "A flame test cannot measure tiny amounts, and colours mask each other."], ["A urine strip, read after one minute.", "A strip cannot measure trace metals in blood."]],
        "ICP-MS detects very small amounts and measures many elements together.", "Which method sorts many kinds of ion in one run?", "Revisit choosing a technique."),
      written("instruments-written", "A clinic wants to check blood calcium routinely and has a small budget. Justify a technique and describe one limitation.",
        ["Suggests AAS (or AES).", "Advantage: cheaper and simpler than ICP-MS, and accurate enough for calcium.", "Disadvantage: usually one element at a time, or less sensitive than ICP-MS."],
        "AAS is a suitable choice. Calcium is present in fairly large amounts, so the high sensitivity of ICP-MS is not needed, and AAS costs less and is simpler to run. Its disadvantage is that it usually measures one element at a time.", "Is calcium a trace amount or a fairly large amount in blood?")
    ]);

  build("f173/3.4.centrifugation", "How does centrifugation separate blood and cell parts?",
    "Explain how spinning separates a mixture by size and density, and how differential centrifugation separates cell parts.",
    ["How readily a particle settles depends on its size and its density relative to the liquid. Spinning speeds up the separation. In blood collected with an anticoagulant, red cells pack at the bottom. White cells and platelets form a narrow middle band. Plasma stays above them and still contains dissolved substances such as glucose.",
     "In a mixture of broken-open cells, larger parts such as nuclei settle relatively readily. The material collected at the bottom is the pellet. The liquid above it is the supernatant. A first spin gives a pellet rich in nuclei. Transferring the supernatant and spinning it faster can give a second pellet rich in mitochondria. Each fraction can still contain other material. Keeping the sample cold slows breakdown. A solution with a similar water potential helps limit damage from water moving into or out of the organelles."],
    ["Centrifugation separates by size and density.", "Differential centrifugation: spin, pour off the supernatant, spin faster.", "It separates groups of parts, not perfectly pure ones."],
    (kit, e) => [
      { type: "input", key: "spin", heading: "Spinning a mixture", paragraphs: [e[0], "On a volume scale, the packed red-cell volume divided by total sample volume gives the red-cell fraction. For example, 1.8 mL in a 4.0 mL sample is 1.8 ÷ 4.0 × 100% = 45%. Count only the bottom layer in the numerator."] },
      choice(kit, "top-layer", "Blood containing an anticoagulant is spun. What is found in the top layer?", "Plasma, which is least dense.",
        [["Red cells, which are most dense.", "Red cells are dense, so they collect at the bottom."], ["White cells and platelets only.", "These form the thin middle layer."], ["Glucose crystals that have settled.", "Glucose stays dissolved in the plasma."]],
        "The least dense part, plasma, stays on top.", "Which part of blood is a liquid?", "Revisit spinning a mixture."),
      { type: "input", key: "steps", heading: "Separating cell parts in steps", paragraphs: [e[1]], photos: () => [fig("diagram-bank/differential-centrifugation-three-spins.svg", 360, 248,
        "Three tubes. After a low speed spin the pellet contains nuclei. The next, faster spin gives a pellet of mitochondria, and a faster one still gives a pellet of small parts.",
        "Each time, the liquid above the pellet is moved to a new tube and spun faster.")] },
      choice(kit, "mito-step", "How are mitochondria collected after the nuclei have formed a pellet?", "Spin the supernatant again, faster.",
        [["Spin the pellet again, more slowly.", "The pellet holds the nuclei; the mitochondria are still in the liquid."], ["Add water and leave the tube to stand.", "Water would damage the parts, and standing does not separate them well."], ["Heat the supernatant until it boils.", "Boiling would destroy the mitochondria."]],
        "Mitochondria are smaller than nuclei, so they need a faster spin of the liquid left above.", "Where are the mitochondria after the first spin?", "Revisit the three spins."),
      written("centrifuge-written", "Explain why a later pellet can be richer in mitochondria than the first.",
        ["Mitochondria are smaller than nuclei and generally settle less readily under these conditions.", "Many mitochondria remain in the supernatant after the first spin.", "The faster second spin of the supernatant brings them down."],
        "The first pellet is enriched in nuclei. Many smaller mitochondria remain suspended. A faster spin of that supernatant can concentrate mitochondria in the next pellet.", "Compare the sizes of nuclei and mitochondria.")
    ]);

  build("f173/3.4.flowcytometry", "How does flow cytometry identify and count cells?",
    "Explain how flow cytometry measures single cells and interpret a simple scatter plot.",
    ["In flow cytometry, cells flow in single file through a laser beam. Detectors record the light scattered by each cell. Forward scatter gives an indication of cell size. Side scatter gives an indication of internal complexity, such as granularity. A fluorescent antibody can reveal which cells carry the particular marker it binds to.",
     "Thousands of cells are measured each second and each is plotted as a dot. Nearby dots have similar measurements. Different cell types can overlap on a scatter plot. A suitable marker can help distinguish them. It is used to count white blood cells, for example CD4 cells in a person with HIV, and to help identify types of leukaemia. It is fast and counts many cells, but the machine is expensive, cells must be separate in a liquid and trained staff are needed."],
    ["Cells pass a laser one at a time.", "Use forward scatter to compare size and side scatter to compare internal complexity. Fluorescence provides separate evidence about a marker.", "Clusters of dots are counted as cell groups."],
    (kit, e) => [
      { type: "input", key: "principle", heading: "One cell at a time", paragraphs: [e[0]], photos: () => [fig("diagram-bank/flow-cytometry-laser.svg", 360, 300,
        "Cells pass one at a time through a narrow stream. A laser hits each cell. Detectors record light that shows size, inside detail and fluorescence from labels.",
        "Each cell is measured as it crosses the laser beam.")] },
      choice(kit, "label-use", "Why are fluorescent antibodies added before flow cytometry?", "To detect a particular marker on cells.",
        [["To make all the cells the same size.", "Antibodies do not change cell size."], ["To break the cells into small parts.", "The cells need to stay whole to be measured."], ["To stop the cells passing the laser.", "The cells must pass the laser to be measured."]],
        "A signal above the background can indicate that the labelled antibody has bound its target. More than one cell type may carry that target.", "What does an antibody bind to?", "Revisit one cell at a time."),
      { type: "input", key: "plot", heading: "Reading a scatter plot", paragraphs: [e[1], "Suppose 40 of 200 single cells carry a marker. The positive fraction is 40 ÷ 200, or 20%. To find the number per millilitre, you also need the total cell concentration. At 500 cells per millilitre, 20% corresponds to 100 marker-positive cells per millilitre."], photos: () => [fig("contributed-photos/flow-cytometry-scatter-worked-example.webp", 720, 640,
        "A scatter plot of side scatter against forward scatter with three clusters of dots. X is low on both axes, Y is in the middle and Z is high on both.",
        "Invented teaching data: three groups of white blood cells, X, Y and Z.")] },
      choice(kit, "largest-group", "On this plot, which group has the largest cells with the most inside detail?", "Group Z, high on both axes.",
        [["Group X, which is densest.", "A dense cluster means many similar cells, not large ones."], ["Group Y, in the middle.", "Y has middle values on both axes."]],
        "Forward scatter shows size and side scatter shows inside detail, so Z is highest on both.", "Which axis shows size?", "Revisit the plot."),
      written("flow-written", "Compare flow cytometry with counting cells using a light microscope. Include one advantage and one disadvantage of flow cytometry.",
        ["Advantage: measures many thousands of cells quickly, or can identify cell types using labels.", "Disadvantage: expensive, needs trained staff, or cells must be separated in a liquid."],
        "Flow cytometry measures thousands of cells each second, so the count is fast and based on many more cells. However, the machine is much more expensive and needs trained staff.", "Think about speed and cost.")
    ]);

  build("f173/3.4.hplc", "How does HPLC separate and measure substances?",
    "Explain how HPLC separates a mixture and interpret retention times and peaks.",
    ["High pressure liquid chromatography (HPLC) pumps a liquid carrying the sample through a column packed with very fine solid particles. Substances that are held more strongly by the solid move more slowly. Each leaves the column at a different time, and a detector records a peak.",
     "The time taken to come out is the retention time. It helps to identify a substance when compared with a known standard run in the same conditions. For equal sample volumes run under the same conditions, a larger peak area for the same substance indicates a higher concentration. Compare the whole area under the peak. A narrow peak can be tall but have a small area. HPLC is used, for example, to measure HbA1c (haemoglobin with glucose attached) and drugs in blood. It separates well and is sensitive, but it is costly and two substances with the same retention time cannot be told apart by time alone."],
    ["Stronger hold on the solid means a longer retention time.", "Compare retention time with a standard to identify; compare peak area to find amount.", "High resolution, but costly; matching times are evidence, not proof."],
    (kit, e) => [
      { type: "input", key: "column", heading: "Through the column", paragraphs: [e[0]] },
      { type: "input", key: "trace", heading: "Reading the trace", paragraphs: [e[1]], photos: () => [fig("contributed-photos/hplc-trace-worked-example.webp", 720, 560,
        "A graph of detector signal against retention time with four peaks: P near 2 minutes, a small Q near 3.5, a tall R near 6 and a broad S near 8.",
        "Invented teaching data: an HPLC trace with four peaks.")] },
      choice(kit, "held-most", "Which peak on this trace is the substance held most strongly in the column?", "S, with the longest retention time.",
        [["R, which has the tallest peak.", "Peak size relates to amount, not to how strongly it is held."], ["P, which is the first to come out.", "Coming out first means it was held least."], ["Q, which has the smallest peak.", "Peak size relates to amount, not to how strongly it is held."]],
        "The longer a substance takes to come out, the more strongly it was held.", "Which axis shows how long it took?", "Revisit retention time."),
      choice(kit, "identify", "A drug standard gives a peak at 5.8 minutes. The patient sample has a peak R at 5.8 minutes. What can be said?", "R may be the drug, under the same conditions.",
        [["R is certainly the drug and nothing else.", "Another substance could have the same retention time."], ["R cannot be the drug, as it is too tall.", "Peak height alone does not identify a substance. Compare retention times."], ["R has nothing to do with the standard.", "The matching retention time is evidence that links them."]],
        "A matching retention time supports identification but does not prove it.", "Could two substances take the same time?", "Revisit retention time."),
      written("hplc-written", "Explain how HPLC could show whether a patient has more of a substance in a second blood sample than in the first.",
        ["Run both samples under the same conditions.", "Find the peak with the same retention time as the standard.", "Compare the peak areas: a larger area means more of the substance."],
        "Inject equal sample volumes under the same conditions and find the peak whose retention time matches a standard. Compare the areas of that peak: a larger area in the second sample means there is more of the substance.", "What part of a peak relates to amount?")
    ]);

  build("f173/3.4.electrophoresis", "What can electrophoresis separate?",
    "Explain how electrophoresis separates DNA, proteins, cells and ions, and the role of PCR with DNA.",
    ["In electrophoresis, a voltage is applied across a gel or a liquid. Charged particles move towards the oppositely charged electrode, and they move at different speeds. DNA is negatively charged, so it moves towards the positive electrode. In a gel, short pieces pass through more easily and travel further than long ones. A ladder of known lengths is run alongside to estimate size. A sample band level with a 500-base-pair ladder band is approximately 500 base pairs long.",
     "When there is very little DNA, the polymerase chain reaction (PCR) first makes many copies of the section wanted. For proteins that keep their natural charge, migration depends on charge as well as size. A DNA ladder cannot give a reliable size for those proteins. Ions and other small charged particles separate in a very fine tube. Whole cells can also be separated by the charge on their surface. Gel electrophoresis is fairly cheap, but similar sizes may not separate clearly."],
    ["Charged particles move towards the opposite charge.", "In a DNA gel, shorter pieces travel further.", "PCR copies DNA before electrophoresis when there is little of it."],
    (kit, e) => [
      { type: "input", key: "gel", heading: "Separating DNA in a gel", paragraphs: [e[0]], photos: () => [fig("diagram-bank/dna-gel-four-lanes.svg", 360, 330,
        "A gel with four lanes: a ladder and samples A, B and C. DNA starts in wells at the negative end and moves towards the positive end. A and C have bands at the same positions; B differs.",
        "A ladder of known lengths and three samples.")] },
      choice(kit, "same-pattern", "Which two samples on this gel have the same band pattern?", "A and C, with bands level.",
        [["A and B, with two bands each.", "The number matches, but the positions do not."], ["B and C, with two bands each.", "Their bands are at different distances."]],
        "Bands at the same distance suggest similar fragment lengths. They do not show the order of the bases.", "Look at how far the bands travelled.", "Revisit the gel."),
      { type: "input", key: "other", heading: "PCR, proteins, ions and cells", paragraphs: [e[1]] },
      choice(kit, "why-pcr", "Why is PCR used before electrophoresis of a very small DNA sample?", "To make enough DNA to be seen.",
        [["To give the DNA a positive charge.", "DNA stays negatively charged."], ["To separate the DNA pieces by size.", "The gel does the separating; PCR makes copies."], ["To cut the DNA into shorter pieces.", "PCR copies DNA; enzymes that cut DNA are a different tool."]],
        "PCR copies the DNA so that the bands contain enough to detect.", "What does PCR make more of?", "Revisit PCR."),
      written("gel-written", "Explain why a short piece of DNA ends up further from the well than a long piece.",
        ["DNA is negatively charged and moves towards the positive electrode.", "The gel is a mesh that slows longer pieces more.", "So shorter pieces move faster and travel further in the same time."],
        "DNA is negatively charged, so both pieces move towards the positive electrode. The mesh of the gel holds back the long piece more, so the short piece moves faster and travels further in the same time.", "Think of moving through a mesh.")
    ]);

  build("f173/3.5.3.biosensors", "How do biosensors detect and measure biological molecules?",
    "Explain the parts of a biosensor, choose one for a purpose and weigh its limits.",
    ["A biosensor uses a biological part, such as an enzyme or an antibody, to recognise one substance. A transducer turns the change into a signal, often an electrical current, and a display shows the result. In many blood glucose meters an enzyme on the test strip reacts with glucose, and more glucose gives a bigger current.",
     "A home pregnancy test uses antibodies to detect the hormone hCG. A line test reports whether the signal reaches a threshold. A glucose meter gives a numerical concentration within its stated range. The useful choice depends on the target and the type of result needed."],
    ["Biological recognition, transducer, signal, display.", "Enzymes and antibodies are specific to one substance.", "Quick and easy, but check accuracy and confirm important results."],
    (kit, e) => [
      { type: "input", key: "parts", heading: "The parts of a biosensor", paragraphs: [e[0], "Calibration links signal to concentration. For example, on a straight calibration line, a signal halfway between two standards corresponds to a concentration halfway between them."], photos: () => [fig("diagram-bank/biosensor-signal-chain.svg", 360, 358,
        "A biosensor in four steps: the sample, a recognition element such as an enzyme, a transducer that makes an electrical signal, and a display.",
        "In a calibrated glucose meter, the current indicates glucose concentration within the measuring range.")] },
      choice(kit, "recognises", "In a glucose biosensor, which part recognises the glucose?", "The enzyme on the test strip.",
        [["The screen showing the number.", "The display only shows the result."], ["The battery inside the meter.", "The battery supplies power and recognises nothing."], ["The plastic case of the meter.", "The case only holds the parts; it recognises nothing."]],
        "The enzyme is the biological part: its active site fits glucose.", "Which part is biological?", "Revisit the parts."),
      { type: "input", key: "choose", heading: "Choosing and judging a biosensor", paragraphs: [e[1], "A glucose meter needs only a small drop of blood and gives a quick result. Heat or damp can damage its strips. A control solution has a known concentration: a reading outside its expected range is a reason to check the strips and meter before relying on sample results.", "A negative line test means the target was not detected at the test threshold. A small amount may still be present. A line test cannot give the exact concentration."] },
      choice(kit, "which-sensor", "Someone needs to check blood glucose several times a day. Which suits best?", "A handheld enzyme glucose meter.",
        [["An antibody test strip for hCG.", "That detects a pregnancy hormone, not glucose."], ["HPLC in a hospital laboratory.", "It is too slow and costly for checks during the day."], ["A flame test on a blood sample.", "A flame test is for metal ions, not for glucose."]],
        "A glucose meter is specific, quick and needs only a drop of blood.", "Which is quick, portable and specific to glucose?", "Revisit choosing a biosensor."),
      written("biosensor-written", "Give one advantage and one disadvantage of a home biosensor compared with a laboratory test.",
        ["Advantage: quick result, small sample, or usable at home.", "Disadvantage: usually less accurate or less sensitive, or affected by storage and use."],
        "A home biosensor gives a result within seconds from a very small sample, so action can be taken straight away. Heat or damp can damage the strips, so an unexpected result needs checking.", "Think about speed and accuracy.")
    ]);
})();
