/* Lessons for OCR v8 statements in the coursework units F172 to F175 that had no Learn teaching (added 22 December 2026).
   F172 2.1.1 incomplete dominance. F173 2.3 haematology, 2.4 microbiology, 2.5 immunoassays, 3.3.2 GC, LC and MS.
   F174 3.2 liver, 3.3.3 salt and water,
   4.2.2 biomarkers, 4.3 treatment and support. F175 3.2 ultrasound and laparoscopy images (23 December 2026), 3.3 preconception care and tests, 4.1 and 4.3 assisted reproduction.
   Drafts for teacher review. Assessed coursework itself is centre-led. */
(function () {
  "use strict";
  if (!window.KeystoneGapLessons) return;
  const F = window.KeystoneGapFigure, C = window.KeystoneGapCommonsPhoto, R = window.KeystoneGapRadiopaedia, mic = "/assets/micrographs/", bank = "/assets/diagram-bank/";
  window.KeystoneGapLessons([
    { k: "f172/2.1.1.incomplete", p: false, t: "What happens when neither allele is dominant?",
      g: "Use the heterozygote’s phenotype to distinguish inheritance patterns and predict a single-gene cross.",
      h: ["In incomplete dominance the heterozygote is intermediate between the two homozygotes.", "In codominance both allele effects can be distinguished in the heterozygote.", "With incomplete dominance, two heterozygotes have an expected phenotype ratio of 1 : 2 : 1."],
      s: [
        ["i", "blend", "What does the heterozygote look like?", [
          "Consider a single flower-colour gene in snapdragons. In this cross, RR flowers are red and WW flowers are white. RW flowers are pink. This intermediate phenotype is called incomplete dominance. An intermediate value lies between the two extremes and need not be exactly halfway.",
          "The alleles remain distinct. An RW plant can pass on R or W. Compare this with human blood group AB: red cells carry both A and B antigens. The two distinguishable products show codominance."]],
        ["c", "wavy", "A red RR plant is crossed with a white WW plant. Which flower colour is expected in their offspring?", "All offspring have pink flowers.",
          [["Red, because R is written first.", "Letter order does not set dominance."], ["Half red and half white.", "Each offspring receives one allele from each parent."], ["Separate red and white patches.", "The heterozygote in this example has one intermediate colour."]],
          "Every offspring is RW and has the intermediate phenotype.", "Which allele can each parent pass on?"],
        ["i", "cross", "What changes when two pink plants are crossed?", [
          "For RW × RW, put one parent’s possible gametes across the top and the other’s down the side. Combine the row and column letters in each box.",
          "Two boxes are RW because either parent can supply R. The four equally likely outcomes predict one red to two pink to one white over many offspring. A small group can depart from this ratio by chance."], null,
          {caption:"Expected offspring of two RW plants",head:["Gamete from second parent","R from first parent","W from first parent"],rows:[["R","RR · red","RW · pink"],["W","RW · pink","WW · white"]]}],
        ["c", "ratio", "Two pink RW plants are crossed. What is the probability that one offspring has white flowers?", "1 in 4.",
          [["1 in 2.", "Two boxes give pink flowers. Only WW gives white."], ["3 in 4.", "Count only boxes with two W alleles."], ["0 in 4.", "Both parents can supply W."]],
          "WW occurs in one of four equally likely boxes.", "Which genotype gives white flowers?"],
        ["w", "incomplete-written", "A pink flower is described as a permanent blend of two alleles. Use the cross to explain why this is misleading.",
          ["RW gives an intermediate phenotype.", "Each gamete receives R or W, so RR and WW can appear again in the offspring."],
          "The colour is intermediate, but R and W remain separate alleles. Two pink parents can produce red or white offspring when both gametes supply the same allele.", "What goes into each gamete?"]
      ] },
    { k: "f173/2.3.haematology", p: "a2", t: "What can blood tests in haematology show?",
      g: "Describe blood cell counts, blood films, iron levels and blood typing, and choose a test for a question.",
      h: ["A blood count is compared with a reference range.", "A blood film shows the size and shape of cells.", "Blood typing prevents a transfusion reaction."],
      s: [
        ["i", "counts", "Blood counts, blood films and iron", [
          "A full blood count gives the number of red blood cells, white blood cells and platelets in a volume of blood, and the haemoglobin concentration. Each value is compared with a reference range for a person of that age and sex. A low haemoglobin concentration shows anaemia. A raised white cell count has several possible causes. The count alone cannot identify one.",
          "A blood film is a thin smear of blood on a slide, stained so that the cells can be seen with a microscope. It shows the size, shape and colour of the cells, for example the small, pale red cells of iron deficiency or the curved cells of sickle cell disease. A blood film shows individual cells. Mature red cells have no nucleus; white cells have a nucleus that takes up stain. A single field cannot give a reliable cell count per litre. Samples are a biological hazard: gloves are worn, and blood and sharps go into the correct waste containers.",
          "A low haemoglobin result prompts investigation of the cause. Ferritin gives information about iron stores. A low ferritin supports iron deficiency; a single serum iron result is less conclusive."],
          [C(mic + "hb-sickle-cell-blood-film.webp", 600, 600, "A stained blood film at high magnification. Most red blood cells are round with a pale centre. One cell in the middle is long, curved and pointed at both ends.", "Blood film from a person with sickle cell disease. Compare the curved cell in the middle with the round cells around it.", "Red_Blood_Cells_in_Sickle_Cell_Disease.jpg", "Gregory Kato", ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"], "Resized and converted to WebP")]],
        ["c", "film", "A count shows anaemia. Which test shows whether the red blood cells are small and pale?", "A stained blood film.",
          [["A blood typing test.", "Blood typing finds the blood group."], ["A white cell count.", "A white cell count does not show the shape of red cells."], ["A urine test strip.", "A urine strip does not show blood cells' shape."]],
          "A blood film lets the cells themselves be seen.", "Which test lets you look at the cells?"],
        ["i", "typing", "Blood typing", [
          "Red blood cells carry antigens on their surface. In the ABO system a person may have antigen A, antigen B, both (group AB) or neither (group O). To find the group, blood is mixed with antibodies against A and against B. If the cells clump together (agglutinate) with anti-A, antigen A is present.",
          "Blood is typed before a transfusion. If a patient is given blood with an antigen that their own antibodies recognise, the donated cells clump and are destroyed, which can be fatal."],
          [C(mic + "hb-blood-group-card.webp", 370, 212, "Part of a blood grouping card with two circles of blood. In the circle labelled Anti-A the blood has formed dark clumps. In the circle labelled Anti-B the blood is smooth with no clumps.", "The blood has clumped with anti-A but not with anti-B, so the red cells carry antigen A only: group A.", "Bedside_card.jpg", "Apers0n, English Wikipedia", ["CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"], "Cropped to two test circles and converted to WebP")]],
        ["c", "group", "A blood sample clumps with anti-A but not with anti-B. What is the blood group?", "Group A.",
          [["Group B.", "Group B cells would clump with anti-B."], ["Group AB.", "Group AB cells would clump with both."], ["Group O.", "Group O cells would clump with neither."]],
          "Clumping with anti-A shows that antigen A is on the cells.", "Which antigen did the antibody find?"],
        ["w", "typing-written", "Explain why blood is typed before a transfusion.",
          ["Red blood cells carry antigens.", "The patient's antibodies would bind to antigens that they recognise as foreign.", "The donated cells would clump and be destroyed, which harms the patient."],
          "Red blood cells carry antigens. If donated cells carry an antigen that the patient's antibodies recognise, the antibodies bind to them and the cells clump and are destroyed, which can be fatal.", "What do the patient's antibodies do?"]
      ] },
    { k: "f173/2.4.microbiology", p: "a2", t: "How are bacteria and fungi cultured and identified safely?",
      g: "Describe safe culturing, three ways to inoculate a plate, and how growth media and stains help to identify microbes.",
      h: ["Sterilise equipment and media; dispose of cultures by autoclaving.", "Streak plates give separate colonies; lawn plates give even growth.", "Selective media let only some microbes grow; differential media make them look different."],
      s: [
        ["i", "safe", "Safe culturing", [
          "Agar plates and nutrient media are sterilised before use, usually in an autoclave, which heats them under pressure. Aseptic technique stops other microbes getting into the culture and stops the culture getting out: the loop is flamed, the lid is lifted as little as possible, and work is done near a flame. Benches are wiped with disinfectant.",
          "Plates are taped, labelled and incubated at 25 °C in schools. Used cultures are autoclaved before disposal. Sterilisation kills all microbes. Disinfection reduces them to a safe level."]],
        ["i", "plates", "Inoculating and identifying", [
          "A streak plate spreads a sample thinner and thinner across the agar, so that single, separate colonies grow. A lawn plate spreads the sample evenly over the whole surface, which suits testing antibiotic discs. In a pour plate the sample is mixed into melted agar, so colonies grow through the agar and can be counted.",
          "Microbes are identified from the shape of their cells under a microscope, from staining such as the Gram stain, and from the appearance of their colonies. A selective medium lets only certain microbes grow. A differential medium makes different microbes look different, for example by a change of colour."],
          [C(mic + "hb-streak-plate.webp", 720, 676, "A round agar plate with dark red agar. Lines of growth run across the plate in sets. In the first set the growth is thick and joined together. In the last set there are separate round colonies.", "A streak plate. Follow the streaks from the thick growth to the end, where single, separate colonies have grown.", "EMB_streak_plate_with_E._coli.jpg", "Budhavee S.N.A", ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"], "Resized and converted to WebP"),
           C(mic + "hb-antibiotic-disc-plate.webp", 720, 713, "A square agar plate covered with an even, pale layer of bacterial growth. Sixteen small white paper discs sit on it. Most discs have a clear dark circle around them where nothing has grown. A few discs have growth right up to their edge.", "A lawn plate with antibiotic discs. A clear circle around a disc shows that the antibiotic stopped the bacteria growing there.", "Antibiotic_sensitivity_test.jpg", "Dr Graham Beards", ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"], "Resized and converted to WebP")]],
        ["i", "reports", "What does the report establish?", [
          "Check that the report and specimen identifiers agree. Read the result together with its status. A pending or invalid result gives no answer about the target. A valid negative result applies to the named target in the sample tested.",
          "Separate what was observed from what it means. Similar-looking patches in a photograph need not have the same identity. Even a confirmed finding in a specimen needs clinical context before it can explain a symptom.",
          "For a percentage of valid reports, count only reports with a valid outcome. If 12 reports are valid and three of those are positive, the percentage positive is 3 ÷ 12 × 100% = 25%."]],
        ["c", "streak", "Which method is used to obtain single, separate colonies from a mixed sample?", "A streak plate.",
          [["A lawn plate.", "A lawn plate gives even growth over the whole surface."], ["A nutrient broth.", "A broth does not give separate colonies."], ["A blood film.", "A blood film is a haematology method."]],
          "Streaking thins out the sample until single cells are left to grow into colonies.", "Which method spreads the cells further apart?"],
        ["c", "selective", "What does a selective medium do?", "Lets only certain microbes grow.",
          [["Makes every microbe grow faster.", "It favours some microbes and stops others."], ["Stains bacteria purple or pink.", "That describes the Gram stain."], ["Sterilises the loop before use.", "A flame sterilises the loop."]],
          "A selective medium contains substances that stop unwanted microbes growing.", "What does the word selective suggest?"],
        ["w", "autoclave", "Explain why used agar plates are autoclaved before they are thrown away.",
          ["The plates may contain large numbers of microbes, some of which could cause disease.", "Autoclaving kills all the microbes (sterilises).", "So they cannot infect people or contaminate the environment."],
          "Used plates contain very large numbers of microbes, and some could cause disease. Autoclaving sterilises the plates, killing all the microbes, so they cannot infect anyone after disposal.", "What might be growing on the plate?"]
      ] },
    { k: "f173/2.5.immunoassays", p: "a2", t: "How do immunoassays detect a substance?",
      g: "Explain the principle of an immunoassay, distinguish qualitative from quantitative results, and weigh advantages and limits.",
      h: ["An antibody preferentially binds its target. A similar molecule may sometimes bind too.", "A label, such as a colour or an enzyme, shows that binding happened.", "Qualitative: present or not. Quantitative: how much."],
      s: [
        ["i", "principle", "Antibodies and labels", [
          "An immunoassay uses antibodies to detect a substance. The shape and chemistry of an antibody’s binding site favour its target. A similar molecule may also fit well enough to produce a signal. A label attached to an antibody shows that binding has happened. The label may be a coloured particle, an enzyme that makes a coloured product, or a fluorescent dye.",
          "A pregnancy test is an immunoassay for the hormone hCG in urine. Other immunoassays detect antibodies against a pathogen to diagnose an infection, the protein PSA in blood to help assess prostate health, the antibodies involved in an allergy, and toxins or drugs."]],
        ["c", "specific", "What makes a pregnancy test selective for hCG?", "Its antibody preferentially binds hCG.",
          [["The coloured label selects hCG from the urine.", "The label makes binding visible. The antibody supplies the binding site."], ["The control line filters out similar hormones.", "The control line checks that the test ran. It does not filter the sample."], ["Only hCG can travel along the test strip.", "Other dissolved substances can travel with the urine along the strip."]],
          "The antibody’s binding site fits hCG. A similar molecule can sometimes bind too.", "What decides what an antibody binds to?"],
        ["i", "results", "Reading the result", [
          "A qualitative result says whether the substance is present, as in the line on a pregnancy test. A quantitative assay uses standards of known concentration to interpret the signal. For example, if standards of 2 and 4 units/mL give readings of 10 and 20 on a straight calibration line, a reading of 15 corresponds to 3 units/mL. A control shows that the test has worked: a pregnancy test with no control line is invalid.",
          "Immunoassays are very sensitive and specific, and many are quick. Limits: a very low concentration, for example very early in pregnancy, can give a false negative, and a similar molecule can sometimes bind and give a false positive. Important results are confirmed by another test."],
          [C(mic + "hb-elisa-plate-blue-wells.webp", 720, 494, "A clear plastic plate with rows of small wells. The liquid in the wells ranges from deep blue through pale blue to colourless.", "An ELISA plate with different colour intensities. Interpreting a sample concentration requires the calibration for that assay.", "ELISA_TMB.jpg", "Ajpolino", ["CC0 1.0 (public domain dedication)", "https://creativecommons.org/publicdomain/zero/1.0/"], "Resized and converted to WebP")]],
        ["c", "quantitative", "Which result is quantitative?", "PSA is 6.2 ng/cm³ of blood.",
          [["A second line appears on the strip.", "A line shows presence only, so it is qualitative."], ["The control line is clearly visible.", "The control line shows that the test worked."], ["The sample tests positive for hCG.", "Positive or negative is a qualitative result."]],
          "A quantitative result is a number with a unit.", "Which result gives an amount?"],
        ["w", "control", "A pregnancy test shows no control line. Explain what should be concluded.",
          ["The control line shows that the test has worked.", "With no control line the result is invalid, whatever the test line shows.", "The test should be repeated with a new strip."],
          "The control line shows that the strip has worked properly. Without it the result is invalid, so nothing can be concluded and the test should be repeated with a new strip.", "What is the control line for?"]
      ] },
    { k: "f173/3.3.2.gcms", p: "a3", t: "How do GC, LC and mass spectrometry identify substances?",
      g: "Explain the principle of each technique, why they are combined, and which samples each suits.",
      h: ["A column separates components. A mass spectrum provides evidence of identity.", "GC suits substances that can be turned into a gas; LC suits those that cannot.", "Compare retention times and spectra with references. Use calibration to estimate concentration."],
      s: [
        ["i", "separate", "Separating with GC and LC", [
          "In gas chromatography (GC) the sample is heated until it is a gas, and a carrier gas moves it through a long, thin column. In liquid chromatography (LC) a liquid carries the sample through a packed column. In both, substances that are held more strongly in the column take longer to come out, so they may reach the detector at different times. Retention time is the interval from injection to detection of a peak. Different substances can have similar retention times.",
          "GC suits small molecules that turn into a gas without breaking down, such as alcohol in blood. LC suits larger molecules or those damaged by heat, such as many drugs, vitamins and proteins."]],
        ["c", "choose", "Which technique suits a large molecule that is destroyed by heating?", "Liquid chromatography.",
          [["Gas chromatography.", "GC heats the sample until it is a gas."], ["A flame test.", "A flame test is for some metal ions."], ["Blood typing.", "Blood typing finds a blood group."]],
          "LC does not need the sample to be turned into a gas.", "Which technique avoids strong heating?"],
        ["i", "identify", "Identifying with mass spectrometry", [
          "A mass spectrometer measures ions according to mass-to-charge ratio (m/z). Compare the positions and relative heights of spectral peaks with a reference to help identify a substance.",
          "The techniques are often combined, as GC-MS or LC-MS. For example, two references might both leave a column at 4 minutes. If their mass spectra differ, the spectrum recorded at 4 minutes can help distinguish them. This is used to test for drugs and to screen newborn babies for some disorders. Compare peak areas for the same substance with standards run under the same conditions. A larger area usually indicates more of that substance within the calibrated range."],
          [F(bank + "gc-ms-separate-then-identify.svg", 380, 288, "A sample is injected into a stream of carrier gas, which carries it through a coiled, heated column. The substances in the sample leave the column one after another and enter a mass spectrometer, which gives a pattern of masses shown as bars of different heights.", "GC-MS: the column separates components; the detector records a spectrum as they emerge.")]],
        ["c", "combine", "Why is chromatography combined with mass spectrometry?", "One separates, the other identifies.",
          [["Both only separate mixtures.", "Mass spectra provide evidence of identity."], ["It makes the equipment cheaper.", "Combined instruments are expensive."], ["Neither works on its own.", "Each works alone, but together they give more information."]],
          "Separating components helps the instrument record a spectrum for each peak. Overlapping peaks can give mixed signals.", "What does each technique do best?"],
        ["w", "gcms-written", "A laboratory must find out which drugs are in a blood sample and how much of each. Explain why LC-MS is suitable.",
          ["LC separates the substances in the mixture.", "A reference spectrum helps identify the substance in a peak.", "A calibrated peak area can indicate how much of that substance is present."],
          "LC separates the drugs in the mixture. Compare each peak’s spectrum with a reference. Use a calibration for that drug to estimate its concentration from peak area. The method is sensitive enough to detect small amounts.", "Separate, identify, then measure."]
      ] },
    /* General investigation skills from F173 topic areas 4 and 5. These teach the meaning of terms with examples unrelated to
       the assessed task. They do not show how to plan, conclude or evaluate the assessed investigation, which stays excluded. */
    { k: "f173/4.2.skills", p: "a1", t: "What do hypothesis, variable, hazard and risk mean?",
      g: "Use the general terms of planning: hypothesis and null hypothesis, variables, contamination, hazard, risk and control measure.",
      h: ["A null hypothesis states that there is no difference or no effect.", "Evidence supports a hypothesis; it does not prove it.", "Hazard: what could cause harm. Risk: how harm could happen. Control measure: what reduces it."],
      s: [
        ["i", "hypothesis", "Hypothesis and null hypothesis", [
          "A hypothesis is a statement that can be tested, for example: caffeine raises heart rate. The null hypothesis states that there is no difference or no effect: caffeine makes no difference to heart rate.",
          "Results either support a hypothesis or do not support it. They do not prove it, because any one investigation has limits."]],
        ["c", "null", "A student predicts that exercise raises breathing rate. Which is the null hypothesis?", "Exercise does not change breathing rate.",
          [["Exercise raises the breathing rate.", "That predicts a difference, so it is the hypothesis."], ["Does exercise change breathing rate?", "A question is not a hypothesis."], ["Breathing rate is counted per minute.", "That describes a measurement, not a prediction."]],
          "A null hypothesis says that there is no difference or no effect.", "Which statement says nothing changes?"],
        ["i", "method", "Variables, contamination and safety", [
          "The independent variable is the one that is changed. The dependent variable is the one that is measured. Keep other factors that could affect the outcome the same. For example, when comparing pulse rates after two activities, count beats over the same time after each activity. A count of 38 beats in 30 seconds gives 76 beats per minute.",
          "Match the instrument to the change you expect. A thermometer marked every 0.1 °C can distinguish a 0.3 °C change. Checking its reading against a known temperature tells you about accuracy.",
          "Contamination is when something unwanted gets into a sample, for example from a dirty pipette. It can give a false positive, a result that shows something that is not really there, or a false negative.",
          "A hazard is something that could cause harm, such as a corrosive chemical. A risk is how that harm could happen and how likely it is. A control measure, such as wearing eye protection, reduces the risk. Hazard symbols on containers warn of dangers such as corrosive, flammable, toxic or a biological hazard."],
          [window.KeystoneGapFigure("/assets/clinical-photos/lab-bench-hazards.webp", 720, 949, "A student stands at a laboratory bench. Her long hair hangs loose. In front of her are an open paper cup, a glass beaker of clear liquid and a lit Bunsen burner. A pair of safety goggles lies on the bench. A rucksack is on the floor by her feet.",
            "The flame is a hazard. The risk is that the student’s loose hair could catch fire. The control measure is to tie her hair back. The drink and the bag on the floor are also hazards. Her eye protection is on the bench, but she should wear it.")]],
        ["c", "hazard", "A student uses sodium hydroxide solution. Which statement describes the risk?", "It could splash into the eyes.",
          [["Sodium hydroxide is corrosive.", "That names the hazard, not the risk."], ["Wear eye protection throughout.", "That is a control measure, not a risk."], ["Sodium hydroxide is in a bottle.", "That does not describe how harm could happen."]],
          "The hazard is the corrosive chemical; the risk is how it could cause harm.", "Which statement says how harm could happen?"],
        ["c", "variable", "A student changes the temperature and measures how fast an enzyme works. What is the dependent variable?", "How fast the enzyme works.",
          [["The temperature of the mixture.", "Temperature is changed, so it is the independent variable."], ["The volume of enzyme solution.", "Volume is kept the same, so it is a control variable."], ["The thermometer that is used.", "A thermometer is equipment, not a variable."]],
          "The dependent variable is the one that is measured.", "Which variable is measured?"],
        ["w", "contamination", "Explain how a pipette that has not been cleaned could cause a false positive result.",
          ["Some of the previous solution stays on the pipette.", "It is carried into the next sample.", "The test detects it, although the sample itself does not contain it."],
          "Some of the previous solution stays on the pipette and is carried into the next sample. The test detects it, so the result is positive although the sample itself does not contain the substance.", "What is left on the pipette?"]
      ] },
    { k: "f173/4.3.recording", p: "a1", t: "How should data be recorded?",
      g: "Distinguish types of data and choose suitable headings, units and precision for a results table.",
      h: ["Qualitative data are descriptions; quantitative data are numbers.", "Continuous data can take any value; discrete data are whole-number counts.", "Record every reading, including repeats, with units in the headings."],
      s: [
        ["i", "types", "Types of data", [
          "Qualitative data are descriptions, such as the colour after a Benedict's test. Quantitative data are numbers. Continuous data can take any value in a range, such as an absorbance of 0.36. Discrete data can only be whole numbers, such as a count of 12 colonies."]],
        ["c", "discrete", "Which is an example of discrete data?", "The number of colonies on a plate.",
          [["The colour of a test strip pad.", "Colour is a description, so it is qualitative."], ["The absorbance of a solution.", "Absorbance can take any value, so it is continuous."], ["The volume added from a burette.", "Volume can take any value, so it is continuous."]],
          "A count can only be a whole number, so it is discrete.", "Which is counted, not measured?"],
        ["i", "tables", "Tables and other records", [
          "Record all the data as they are collected, including every repeat, not only the mean. In a results table, put the independent variable in the first column. Put the quantity and its unit in each heading, such as Volume / cm³, and not in the body of the table. For readings from the same instrument on the same setting, record the precision it supports. If it fails to take a reading, mark the entry as missing and note why. A zero means that zero was measured.",
          "Other formats suit other evidence. A labelled drawing or a photograph records what a slide looked like. A spreadsheet helps with calculations and graphs. A datalogger records many readings automatically over time."]],
        ["c", "heading", "Which column heading is written correctly?", "Volume of acid / cm³",
          [["Volume of acid (lots)", "A heading needs a unit, not a description."], ["cm³ only, with no name", "A heading needs the quantity as well as the unit."], ["Volume, with units in rows", "Units go in the heading, not in each row."]],
          "A heading gives the quantity and its unit.", "What two things does a heading need?"],
        ["w", "repeats", "Explain why every repeat reading is recorded, and not only the mean.",
          ["Repeats show how close together the readings are.", "An anomalous reading can be identified.", "The mean can be checked or recalculated."],
          "Recording each repeat shows how close together the readings are and lets an anomalous reading be spotted. The mean can then be checked. Investigate an unusual reading before deciding whether there is evidence to exclude it.", "What could you not see from the mean alone?"]
      ] },
    { k: "f173/5.1.errors", p: "a1", t: "How are anomalies and errors recognised?",
      g: "Distinguish an anomalous result, random error and systematic error, and use the terms repeatable, accurate and valid.",
      h: ["Investigate an unexpected result. Record the reason for any exclusion.", "A systematic error shifts every reading the same way.", "Repeatable: repeats agree. Accurate: close to the true value. Valid: measures what was intended."],
      s: [
        ["i", "errors", "Anomalies and two kinds of error", [
          "Raw data are processed so that patterns can be seen, for example by calculating a mean or plotting a graph. An anomalous result is one that does not fit the pattern of the others. Keep the original reading, check the method and repeat if possible. For example, if liquid spilled during one measurement, record the spill and explain why that value is unsuitable for the mean.",
          "Random error makes readings scatter unpredictably. The mean of independent repeats can reduce its effect. A systematic error shifts every reading in the same direction, for example a balance that was not set to zero. Taking more repeats cannot correct that offset. Check against a reference and correct the cause before measuring again."]],
        ["i", "pattern", "Which reading needs checking?", [
          "In this table the middle reading breaks the steady rise. At 4 minutes the temperature is 19 °C, then it rises to 28 °C at 6 minutes. On a graph the same reading would sit below the pattern of nearby points.",
          "Keep the reading. Check the time and temperature against the original record before deciding whether to repeat the measurement."], null,
          { caption: "Temperature of water during steady heating", head: ["Time (min)", "Temperature (°C)"], rows: [["0", "22"], ["2", "24"], ["4", "19"], ["6", "28"], ["8", "30"]] }],
        ["c", "anomaly", "Three titres are 12.4, 12.5 and 15.9 cm³. What should be done with 15.9?", "Treat it as anomalous and repeat.",
          [["Include it in the mean as usual.", "Check the unexpected reading before deciding how to use it."], ["Change it to 12.5 in the table.", "Results are never changed; the reading stays recorded."], ["Discard all three readings.", "The other two readings agree closely with each other."]],
          "Keep 15.9 in the table. Check the method and repeat the titration before deciding which readings to use.", "Which reading does not fit?"],
        ["c", "systematic", "A colorimeter was not zeroed, so every reading is 0.05 too high. What type of error is this?", "A systematic error.",
          [["A measurement error that averages out.", "Every reading is shifted the same way, so it does not average out."], ["An anomalous result in one reading.", "All the readings are affected, not only one."], ["No error, as the readings agree.", "The readings are all too high, so they are not accurate."]],
          "A systematic error shifts all the readings in the same direction.", "Are all the readings affected in the same way?"],
        ["i", "uncertainty", "How uncertain is a difference between readings?", [
          "An empty container reads 12.0 g and the filled container reads 32.0 g. The measured mass of the contents is 20.0 g. Each reading can be up to 0.1 g above or below its true value.",
          "The largest possible difference occurs when the filled mass is highest and the empty mass is lowest. The two 0.1 g bounds add, giving 20.0 ± 0.2 g. As a percentage of the measured mass, the maximum uncertainty is (0.2 ÷ 20.0) × 100% = 1%."]],
        ["i", "terms", "Repeatable, accurate and valid", [
          "Results are repeatable when repeats give similar values. A result is accurate when it is close to the true value. A balance that reads 0.2 g too high can give very similar repeats. They agree, but the offset makes them inaccurate.",
          "Validity depends on the question. To compare the absorbency of two dressings, a technician tests a larger piece of one material. It takes up more liquid. The difference could be due to the size of the piece or the material. Use equal-sized pieces and keep the test conditions the same."]],
        ["w", "systematic-written", "Explain why taking more repeats does not remove a systematic error.",
          ["A systematic error shifts every reading in the same direction by a similar amount.", "So every repeat is affected in the same way, and so is the mean.", "Identify the cause. For a zero offset, zero the instrument and check it against a reference."],
          "If a balance reads 0.2 g high each time, its mean also reads 0.2 g high. Repeating the weighing leaves the offset in place. Zero the balance and check it with a known mass.", "What happens to every reading?"]
      ] },
    { k: "f174/3.2.2.liverjobs", p: "a3", t: "What does the liver do with fats, stores and toxins?",
      g: "Describe the liver's roles in fat metabolism, storage of nutrients and detoxification.",
      h: ["The liver makes fatty acids and cholesterol.", "It stores glycogen, fat-soluble vitamins and iron.", "It converts ammonia to urea, metabolises alcohol and many medicines, and produces bile."],
      s: [
        ["i", "fats", "Fats and stores", [
          "When more carbohydrate is eaten than the body needs, the liver can convert the excess into fatty acids, which are stored as fat. The liver also makes cholesterol, which is needed for cell membranes and to make some hormones. Too much cholesterol in the blood raises the risk of heart disease.",
          "After a meal, liver cells can store glucose as glycogen. Between meals they can break down glycogen and release glucose into the blood.",
          "The liver also stores fat-soluble vitamins, such as vitamin A, and minerals, such as iron. Stored iron can be used to make haemoglobin. Because these are stored and not quickly excreted, taking too much over time can be harmful."]],
        ["c", "store", "Which nutrient does the liver store for long periods?", "Vitamin A, which is fat-soluble.",
          [["Vitamin C, which is water-soluble.", "Water-soluble vitamins are not stored in large amounts."], ["Fibre, which is not digested.", "Fibre is not absorbed, so it is not stored."], ["Water, held in liver cells.", "The liver is not a water store."]],
          "Fat-soluble vitamins, such as vitamin A, are stored in the liver.", "Which vitamins dissolve in fat?"],
        ["i", "detox", "Detoxification and bile", [
          "Detoxification means changing a harmful substance into a less harmful one. Ammonia, from the breakdown of excess amino acids, is toxic, and the liver converts it to urea. Liver enzymes break down alcohol. If alcohol enters the blood faster than it is removed, the amount in the body rises.",
          "Liver enzymes also metabolise many medicines. Changing a drug can make it easier to excrete. Its products may still be active or harmful.",
          "When old red blood cells are broken down, iron can be reused. A pigment from haemoglobin breakdown is removed in bile. Liver cells produce bile. Its salts break large fat droplets into smaller ones in the small intestine, giving lipase a larger surface area to act on."]],
        ["c", "ammonia", "What does the liver do with toxic ammonia?", "Converts it to urea.",
          [["Stores it as glycogen.", "Glycogen is a store of glucose."], ["Releases it into bile only.", "Ammonia is converted to urea, which leaves in urine."], ["Turns it into cholesterol.", "Cholesterol is not made from ammonia."]],
          "Urea is much less toxic than ammonia and is excreted by the kidneys.", "Which less harmful substance leaves in urine?"],
        ["w", "liver-damage", "The liver normally inactivates a medicine. Explain why its effects could last longer in someone with severe liver damage.",
          ["Liver enzymes normally inactivate this medicine.", "Liver damage may slow its inactivation.", "The active medicine may remain in the blood for longer."],
          "If liver damage slows inactivation, the active medicine may remain in the blood for longer, prolonging its effect.", "What does a healthy liver do to a drug?"]
      ] },
    { k: "f174/3.3.3.saltwater", p: "a3", t: "Why must salt and water be kept in balance?",
      g: "Explain why sodium chloride and water potential are controlled, and how salt intake and activity change a person's needs.",
      h: ["Salt in the blood affects its water potential.", "A high salt intake over time can raise blood pressure.", "Sweating loses water and salt, so needs rise with activity and heat."],
      s: [
        ["i", "why", "Salt and water potential", [
          "Sodium chloride (salt) dissolved in the blood lowers its water potential. If the water potential of the blood is too low, water leaves the body's cells by osmosis and they shrink. If it is too high, water enters cells and they swell. Large changes in cell volume interfere with cell function. The kidneys adjust how much water and salt leave in urine.",
          "After water loss, the kidneys return more water to the blood. A smaller volume of more concentrated urine is produced. After excess water intake, less water is returned and a larger volume of more dilute urine is produced. Both responses move blood water potential back towards its usual range.",
          "Sodium ions are also needed for nerve impulses and muscle contraction. Eating too much salt over time tends to hold more water in the blood, which raises blood pressure and the risk of heart disease and stroke. UK guidance is that adults should eat no more than 6 g of salt a day."],
          [F(bank + "body-cell-and-blood-water-potential.svg", 380, 248, "Three panels show one body cell in blood of different water potential. When the water potential of the blood is too low, water leaves the cell and it shrinks. When it is normal the cell keeps its size. When it is too high, water enters the cell and it swells.", "Water leaves a cell when the water potential of the blood is too low and enters when it is too high. Not to scale.")]],
        ["c", "pressure", "What is the main long-term health effect of eating too much salt?", "Higher blood pressure.",
          [["Lower blood pressure.", "Extra salt tends to raise blood pressure."], ["Weaker bones from less calcium.", "That is not the main effect of too much salt."], ["More glucose in the urine.", "Glucose in urine is linked to diabetes."]],
          "A high salt intake can cause water retention and raise blood pressure over time.", "What does salt do to the volume of blood?"],
        ["i", "needs", "Activity, lifestyle and comparing intakes", [
          "Needs change with activity and lifestyle. Long periods of work in the heat can increase water and salt losses in sweat. The amounts lost vary with how much the person sweats. A person who eats many processed foods can take in far more salt than they need without noticing.",
          "To compare a person's intake with the guidance, add up the salt in each food. For example, 1.5 g at breakfast, 2.6 g at lunch and 3.4 g in the evening is 7.5 g, which is 1.5 g above the 6 g limit. The limit is an upper bound, not an amount everyone should try to reach."]],
        ["c", "intake", "A person eats 2.2 g, 3.1 g and 2.9 g of salt in three meals. How does this compare with a 6 g daily limit?", "8.2 g, which is 2.2 g over.",
          [["8.2 g, which is 2.2 g under.", "8.2 g is more than 6 g."], ["6.0 g, which is on the limit.", "Add the three values: 2.2 + 3.1 + 2.9 = 8.2."], ["2.9 g, which is well under.", "Add all three meals, not only the last."]],
          "2.2 + 3.1 + 2.9 = 8.2 g, and 8.2 − 6 = 2.2 g over the limit.", "Add the three values first."],
        ["w", "sweat", "Explain why a runner in hot weather needs more water and salt than usual.",
          ["Sweating increases to cool the body.", "Sweat contains water and salt, so both are lost.", "They must be replaced to keep the water potential of the blood within its normal range."],
          "In hot weather a runner sweats more to cool down. Sweat contains water and salt, so both are lost and must be replaced to keep the water potential of the blood within its normal range.", "What does sweat contain?"]
      ] },
    { k: "f174/4.2.2.biomarkers", p: "a4", t: "What can biomarkers in blood, urine, saliva and tissue show?",
      g: "Name the biomarkers used in nutrition and compare the samples they are measured in.",
      h: ["A biomarker is a measurable sign of what is happening in the body.", "Blood gives the widest range of measurements.", "Urine and saliva are easy to collect but vary more."],
      s: [
        ["i", "markers", "Biomarkers in blood", [
          "A biomarker is something that can be measured to show what is happening in the body. Blood tests measure blood sugar (glucose), cholesterol and triglycerides (fats), vitamin levels, electrolytes (ions such as sodium and potassium) and hormones.",
          "A fasting sample is often used for glucose and fats, because a recent meal would raise them. One blood glucose reading shows that moment only. HbA1c, haemoglobin with glucose attached, shows the average glucose over the past two to three months."]],
        ["c", "fasting", "Why is a fasting blood sample used to measure triglycerides?", "A recent meal would raise the level.",
          [["Fasting makes the blood easier to take.", "Fasting does not change how the sample is taken."], ["Triglycerides are only made at night.", "Triglycerides are in the blood throughout the day."], ["Food removes fats from the blood.", "A meal adds fats to the blood."]],
          "Fats from a meal enter the blood, so a fasting sample gives a fair baseline.", "What does a meal add to the blood?"],
        ["i", "samples", "Comparing samples", [
          "Blood gives accurate values for many biomarkers, but taking it needs a trained person and a needle. Urine is easy and painless to collect and can show glucose or ketones, but its concentration changes with how much the person has drunk. Saliva is easy to collect and can be used for some hormones, though the levels are low and vary through the day.",
          "A tissue biopsy is a small piece of tissue removed for examination, for example from the lining of the small intestine in suspected coeliac disease. It gives direct evidence of damage but is invasive, so it carries a small risk."],
          [C(mic + "hb-coeliac-biopsy.webp", 720, 638, "A stained micrograph of small-intestine lining from a person with coeliac disease. The surface folds are short and blunt instead of tall villi, and many small dark cells fill the tissue.", "A biopsy from the lining of the small intestine of a person with coeliac disease, seen with a microscope. The villi are short and blunt, which is direct evidence of damage.", "Coeliac_path.jpg", "Samir, English Wikipedia", ["CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"], "Resized and converted to WebP")]],
        ["c", "biopsy", "Which sample gives direct evidence of damage to the lining of the small intestine?", "A tissue biopsy.",
          [["A saliva sample.", "Saliva does not show the intestinal lining."], ["A urine sample.", "Urine does not show the intestinal lining."], ["A finger-prick blood test.", "A blood test may suggest a problem but does not show the lining."]],
          "A biopsy lets the tissue itself be examined.", "Which sample is a piece of the tissue?"],
        ["w", "urine-blood", "Give one advantage and one disadvantage of a urine test compared with a blood test.",
          ["Advantage: painless, easy to collect, no needle or trained person needed.", "Disadvantage: concentration varies with fluid intake, or fewer biomarkers can be measured accurately."],
          "A urine sample is painless and easy to collect without a needle. However, its concentration changes with how much the person has drunk, so it is less accurate than a blood test.", "Think about collecting the sample, then accuracy."]
      ] },
    { k: "f174/4.3.1.management", p: "a4", t: "How are nutritional disorders treated, and who helps?",
      g: "Describe treatments for malnutrition, diabetes, obesity and fatty liver disease, and the roles of staff, clinics and support groups.",
      h: ["Type 1 diabetes needs insulin replacement. Type 2 management depends on how well blood glucose is controlled.", "Obesity and fatty liver disease are managed first by lifestyle changes.", "Specialist staff, support groups and food agencies help people keep to a plan."],
      s: [
        ["i", "treat", "Matching treatment to the disorder", [
          "For undernutrition, identify what is missing and why. Someone eating too little may need more energy and protein. Someone unable to absorb a vitamin may remain deficient even when energy intake is sufficient.",
          "In type 1 diabetes the pancreas produces little or no insulin. Insulin replacement and glucose monitoring are essential. In type 2 diabetes, cells respond less well to insulin and production may fall. Diet, activity, medicines and sometimes insulin help manage blood glucose. Monitoring depends on the individual and their treatment.",
          "Obesity and non-alcoholic fatty liver disease (NAFLD), in which fat builds up in the liver, are managed with a plan of lifestyle changes: a healthier diet and more activity. If weight loss is appropriate, sustained changes can reduce liver fat. Cholesterol-lowering medicines may also be prescribed to reduce cardiovascular risk. Bariatric surgery, which reduces the size of the stomach, is offered to certain people with severe obesity."],
          [C(mic + "hb-insulin-pump-worn.webp", 436, 420, "A hand holds a small device with a screen and buttons at a person's waist. A thin tube runs from the device to a white patch stuck on the skin of the abdomen.", "An insulin pump. Insulin passes along the thin tube and through the skin under the white patch.", "Insulin_pump_with_infusion_set.jpg", "Mbbradford, English Wikipedia", ["Public domain", "https://commons.wikimedia.org/wiki/File:Insulin_pump_with_infusion_set.jpg"], "Converted to WebP")]],
        ["c", "type1", "Why does type 1 diabetes always need insulin treatment?", "Insulin production is too low.",
          [["The body's cells ignore insulin.", "That describes type 2 diabetes."], ["Diet alone removes blood glucose.", "Diet cannot replace missing insulin."], ["The liver stores too much insulin.", "The liver does not store insulin."]],
          "Insulin replacement supplies the hormone that the body can no longer produce in sufficient amounts.", "What is missing in type 1 diabetes?"],
        ["i", "people", "Staff, clinics, support groups and agencies", [
          "Health care staff gather information about lifestyle, family history, symptoms and diet, often using a food diary or a survey. A GP assesses and refers. A dietitian designs the diet plan. A specialist nurse, such as a diabetes nurse, teaches the person to manage their condition and carries out check-ups. Specialist clinics bring these staff together, and they share information so that the plan is consistent.",
          "Support groups, such as weight loss groups, give encouragement from people in the same position, which helps people to keep to a plan. Food agencies and government campaigns give advice on healthy eating, and food banks help people who cannot afford enough food."]],
        ["c", "dietitian", "Which professional designs a diet plan for a person with a nutritional disorder?", "A dietitian.",
          [["A radiologist.", "A radiologist interprets images."], ["A pathologist.", "A pathologist studies samples in the laboratory."], ["A sonographer.", "A sonographer carries out ultrasound scans."]],
          "Dietitians are trained to plan diets for health conditions.", "Whose job title contains the word diet?"],
        ["w", "support-group", "Explain how a weight loss support group can help a person with obesity.",
          ["Members encourage one another and share experience.", "Regular meetings or weigh-ins keep the person motivated and accountable.", "So the person is more likely to keep to the diet and activity plan."],
          "In a support group, people in the same position encourage one another and share what works. Regular meetings keep the person motivated, so they are more likely to keep to their diet and activity plan.", "Why is it hard to keep to a plan alone?"]
      ] },
    { k: "f175/3.2.images", p: "a3", t: "What can ultrasound and laparoscopy images show?",
      g: "Use ultrasound and laparoscopy images to look for causes of infertility, and say what each type of image cannot show.",
      h: ["On an ultrasound image, clear fluid looks black and solid tissue looks grey.", "Many small follicles suggest a polycystic ovary. One large, solid, round lump suggests a fibroid.", "Laparoscopy gives a direct view of the outside of the uterus, oviducts and ovaries."],
      s: [
        ["i", "ultrasound", "How to read an ultrasound image", [
          "An ultrasound scan uses sound waves to make an image of the uterus and ovaries. The sound comes from a probe, at the curved top edge of the image. Tissues reflect the sound back. Clear fluid reflects very little sound, so it looks black. Solid tissue looks grey, and strong reflections look white.",
          "In the image below, the uterus is normal. The darker grey band is the muscle wall. The paler area inside it is the lining. The wall has no round lumps in it."],
          [R(mic + "radiopaedia-normal-uterus-ultrasound.webp", 760, 497, "An ultrasound image in shades of grey, with a black half circle at the top where the probe is. Below it is a curved, darker grey band. Inside the band is a paler grey area with a smooth edge.", "Ultrasound image of a normal uterus: a darker muscle wall around the paler lining. The scale on the right is in centimetres.", 31750, "Bruno Di Muzio", "Cropped and converted to WebP")]],
        ["c", "black-area", "On an ultrasound image, one round area looks completely black. What is it most likely to contain?", "Clear fluid.",
          [["Solid muscle.", "Solid muscle reflects some sound, so it looks grey."], ["Bone.", "Bone reflects sound strongly, so its surface looks white."], ["Scar tissue.", "Scar tissue is solid and reflects sound, so it does not look black."]],
          "Clear fluid reflects very little sound back to the probe, so it looks black.", "Which of these reflects the least sound?"],
        ["i", "findings", "What to look for in the uterus and ovaries", [
          "A polycystic ovary contains many small black circles, mostly around its edge. These are fluid-filled follicles. A single scan shows their appearance at one point in time. The image alone does not show that a person has polycystic ovary syndrome (PCOS). Hormone levels and the pattern of periods are checked too.",
          "Endometriosis is tissue like the uterine lining growing outside the uterus. In an ovary, it can form a cyst filled with old blood. Blood products can give the cyst fine, evenly spread internal echoes. Clear fluid usually appears black.",
          "A fibroid is a growth made of muscle and fibrous tissue, in or on the wall of the uterus. It is not cancer. It is solid, so it looks grey all the way through."],
          [R(mic + "radiopaedia-polycystic-ovary-ultrasound.webp", 760, 508, "An ultrasound image. Near the top is an oval, grey ovary. About ten small black circles sit around its edge, and the middle of the ovary is evenly grey.", "Ultrasound image of a polycystic ovary. The small black circles around the edge of the ovary are follicles.", 75514, "Mahmoud Nady Hassan Mostafa", "Cropped and converted to WebP"),
           R(mic + "radiopaedia-endometrioma-ultrasound.webp", 490, 605, "An ultrasound image. A large round shape with a thin white edge is filled with even grey. Below it is a black crescent.", "Ultrasound image of a cyst caused by endometriosis: a large, smooth, round shape filled with even grey. The black crescent below it is clear fluid outside the cyst. \u201cRt adnexa\u201d means the area to the right of the uterus.", 12511, "Maulik S Patel", "Cropped to one of two views and converted to WebP")],
          { caption: "What to look for on an ultrasound image", head: ["What the image shows", "What it may suggest"], rows: [
            ["Many small black circles around the edge of an ovary", "Polycystic ovary"],
            ["One black circle with a thin, smooth wall", "Simple cyst, filled with clear fluid"],
            ["One smooth, round shape filled with even grey", "Cyst caused by endometriosis"],
            ["A lump in an ovary with solid grey parts as well as black fluid", "Possible ovarian tumour, so more tests are needed"],
            ["A large, solid, round lump with streaks of grey, joined to the uterus", "Fibroid"],
            ["A pale lining in the uterus that is thin, has gaps or is split into parts", "Possible scarring"]] }],
        ["c", "read-ultrasound-report", "Use the report and the table above. What does the scan suggest?", "A fibroid.",
          [["A polycystic ovary.", "A polycystic ovary has many small black circles. The report describes one large lump."], ["A simple cyst.", "A simple cyst is filled with clear fluid, so it looks black. The report says that this lump is solid."], ["A cyst caused by endometriosis.", "This type of cyst forms in an ovary. The report says that this lump is joined to the uterus."]],
          "A fibroid is a solid lump in or on the wall of the uterus. The report says that the lump is solid and joined to the uterus. The image matches this, because the lump is grey all the way through.", "Which row of the table describes a large, solid lump?",
          R(mic + "radiopaedia-fibroid-ultrasound.webp", 688, 816, "An ultrasound image. One large round shape fills most of the image. It is streaky grey all the way through and has a curved edge. Two small white crosses mark its left and right sides.", "Ultrasound image taken over the uterus. The scale on the left is in centimetres.", 12850, "Maulik S Patel", "Cropped to one of two views and converted to WebP; report reworded in simpler language"),
          { heading: "Part of the scan report says:", lines: ["There is one large, solid lump, about 8 cm across.", "The lump is joined to the back wall of the uterus. It is pushing the uterus forwards."],
            note: "On the image, the two small white crosses mark the sides of the lump. The inside of the lump is grey, not black." }],
        ["c", "read-ovary-report", "Use the report and the table above. What does the scan suggest?", "An ovarian tumour.",
          [["A simple cyst.", "A simple cyst contains only clear fluid. The report says that this lump also has a solid part."], ["A polycystic ovary.", "A polycystic ovary has many small black circles. The report describes one large lump."], ["A fibroid.", "A fibroid grows in or on the wall of the uterus. The report says that this lump is in an ovary and the uterus is normal."]],
          "A simple cyst contains only clear fluid, so it looks black all the way through. This lump also has a solid part, so it may be a tumour. The scan alone does not show whether a tumour is cancer. More tests are needed to find out.", "Which row of the table describes a lump with a solid part as well as fluid?",
          R(mic + "radiopaedia-ovarian-tumour-ultrasound.webp", 760, 516, "An ultrasound image. A large black area with a curved edge fills the middle. An uneven grey area reaches into the black from the top. Four small white crosses mark its edges.", "Ultrasound image of the right ovary.", 78844, "Alexandra Stanislavsky", "Cropped and converted to WebP; report reworded in simpler language"),
          { heading: "Part of the scan report says:", lines: ["There is a lump in the right ovary, about 6 cm across at its widest.", "The lump contains fluid and a solid part. The solid part is about 3 cm across.", "The uterus is normal."],
            note: "On the image, the fluid is black. The four small white crosses mark the edges of the solid part, which is grey." }],
        ["i", "scarring", "Scarring in the uterus", [
          "Scar tissue can form inside the uterus after an infection or an operation. An embryo may not be able to implant where the lining is scarred.",
          "The two images below show the uterus from the same angle. In the normal uterus, the pale lining is one oval area. In the second image, a thin, dark band of scar tissue splits the pale lining into two parts.",
          "The woman in the second image could not become pregnant after an operation on her uterus. Doctors removed the scar tissue and she became pregnant three months later. Scars are often harder to see than this, so a thin camera may be passed into the uterus to look for them."],
          [R(mic + "radiopaedia-normal-uterus-across-ultrasound.webp", 760, 513, "An ultrasound image. In the middle of a darker grey area is one paler, oval area.", "Ultrasound image of a normal uterus. The pale lining in the middle is one oval area.", 31750, "Bruno Di Muzio", "Cropped and converted to WebP"),
           R(mic + "radiopaedia-scarred-uterus-across-ultrasound.webp", 760, 513, "An ultrasound image. In the middle of a darker grey area are two smaller, paler areas side by side, with a narrow dark gap between them.", "Ultrasound image of a uterus with scarring. The pale lining is in two parts, with a thin, dark band of scar tissue between them.", 14540, "Maulik S Patel", "Cropped and converted to WebP")]],
        ["c", "scar-effect", "How can scarring in the uterus cause infertility?", "An embryo may not be able to implant.",
          [["An oocyte may not be released.", "Oocytes are released from an ovary. This scarring is in the uterus."], ["An oviduct may be too short.", "This scarring is in the uterus. It does not change the length of an oviduct."], ["Sperm may not be produced.", "Sperm are produced in the testes, not in the uterus."]],
          "An embryo implants in the lining of the uterus. Scar tissue replaces part of the lining, so implantation is less likely.", "What normally happens in the lining of the uterus after fertilisation?"],
        ["i", "laparoscopy", "How to read a laparoscopy image", [
          "In a laparoscopy, a thin camera is passed through a small cut in the abdomen. It gives a direct view in colour of the outside of the uterus, oviducts and ovaries. It does not show the lining inside the uterus.",
          "To find out if the oviducts are blocked, a coloured dye is put into the uterus during the laparoscopy. If an oviduct is open, dye comes out of its far end. If no dye comes out, that oviduct may be blocked.",
          "Endometriosis can look like small, dark spots on the organs or on the lining of the abdomen. It can also cause scar tissue, which can stick organs together."],
          [C(mic + "hb-laparoscopy-uterus-oviducts-ovaries.webp", 760, 735, "A colour photograph from inside the abdomen. A large, smooth, pink dome fills the middle. A pink tube curves down from each side of it. Below, on each side, is a smaller, pale grey-white shape. A thin black instrument comes in from the left.", "Laparoscopy image. The large pink dome is the uterus. An oviduct curves down from each side of it. The two pale shapes below are the ovaries. The black rod is an instrument, and the yellow tissue is fat.", "Female_reproductive_system.jpg", "Hic et nunc", ["CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"], "Resized and converted to WebP")]],
        ["c", "dye-one-side", "During a laparoscopy, dye put into the uterus comes out of the left oviduct but not the right. What does this suggest?", "The right oviduct may be blocked.",
          [["The left oviduct may be blocked.", "Dye came out of the left oviduct, so it is open."], ["Both oviducts are open.", "Dye would come out of both oviducts if both were open."], ["The right ovary has a cyst.", "The dye passes through the uterus and oviducts. It does not show what is inside an ovary."]],
          "Dye can only come out of the end of an oviduct that is open all the way along.", "Which side did the dye not pass through?"],
        ["c", "read-laparoscopy", "Look at the dark spots in the upper middle of this laparoscopy image. What do they suggest?", "Endometriosis.",
          [["Fibroids.", "A fibroid is a solid, round lump joined to the uterus, not a group of small dark spots."], ["A polycystic ovary.", "Follicles are inside the ovary and are seen on an ultrasound image."], ["Dye from an open oviduct.", "Dye would spread as a coloured liquid. These are separate spots on the surface."]],
          "Small, dark blue-black spots on the lining of the abdomen are a sign of endometriosis. A small sample can be taken to confirm it.", "Which condition can look like small, dark spots?",
          C(mic + "hb-laparoscopy-endometriosis.webp", 760, 570, "A colour photograph from inside the abdomen. The lining is pink and orange with thin red blood vessels. A group of small, dark blue-black spots lies in the upper middle.", "Laparoscopy image of the lining of the abdomen, behind the uterus. The bright white marks are reflections of the camera\u2019s light.", "Douglas_endometriose.jpg", "Hic et nunc", ["Public domain", "https://commons.wikimedia.org/wiki/File:Douglas_endometriose.jpg"], "Resized and converted to WebP")],
        ["w", "why-laparoscopy", "A woman has symptoms of endometriosis, but her ultrasound image looks normal. Explain why a doctor may still suggest a laparoscopy, and why it was not done first.",
          ["Small areas of endometriosis may not show on an ultrasound image.", "Laparoscopy gives a direct view of the outside of the organs, so dark spots or scar tissue can be seen.", "Laparoscopy is an operation under anaesthetic, so it carries more risk than an ultrasound scan."],
          "Small areas of endometriosis may not show on an ultrasound image, so a normal image does not rule it out. Laparoscopy gives a direct view of the organs, so dark spots or scar tissue can be seen. It was not done first because it is an operation under anaesthetic and carries more risk than an ultrasound scan.", "What can a camera inside the abdomen see that sound waves may miss?"]
      ] },
    { k: "f175/3.3.preconception", p: "a3", t: "How can preconception care and fertility tests help?",
      g: "Describe preconception care, complementary therapies and the main fertility tests, and what each can and cannot show.",
      h: ["Preconception care improves health before pregnancy, for example folic acid and a healthy BMI.", "Semen analysis and hormone profiles are simple first tests.", "Evidence for complementary therapies is limited."],
      s: [
        ["i", "care", "Preconception care and complementary therapies", [
          "Preconception care is advice and checks before a couple try for a baby. It covers complications in any earlier pregnancy, BMI, diet, exposure to toxins such as tobacco smoke and alcohol, medical conditions and their medicines, and immunity to rubella. The neural tube develops very early, sometimes before a person knows they are pregnant. Folic acid before conception and in early pregnancy lowers the risk of neural tube defects such as spina bifida. A very high or low BMI can be associated with disrupted ovulation; BMI alone cannot show whether ovulation occurred.",
          "Some people use complementary therapies such as acupuncture or nutritional therapy. They may help people to feel less stressed, but the evidence that they improve fertility is limited. They are used alongside medical care, not in place of it."]],
        ["c", "folic", "Why is folic acid advised before conception?", "It lowers the risk of spina bifida.",
          [["It raises the chance of having twins.", "Folic acid does not cause twin pregnancies."], ["It stops the menstrual cycle.", "Folic acid does not stop the cycle."], ["It gives immunity to rubella.", "Immunity to rubella comes from vaccination or past infection."]],
          "Folic acid is needed as the baby's spine and nervous system form, very early in pregnancy.", "Which condition affects the developing spine?"],
        ["i", "tests", "Fertility tests", [
          "Semen analysis counts the sperm and checks how well they move and their shape. A hormone profile is a set of blood tests, for example a progesterone measurement timed to the cycle to look for evidence of recent ovulation. In hysterosalpingography, a dye that shows on X-rays is passed through the uterus to show whether the oviducts are blocked. In laparoscopy, a thin camera is passed through a small cut in the abdomen to look directly for problems such as endometriosis.",
          "Choose a test for the question it can answer. Laparoscopy gives a direct view but involves surgery and anaesthesia. Whether it is appropriate depends on symptoms, history and other findings. Some couples have no identified cause."],
          [C(mic + "hb-hysterosalpingogram-normal.webp", 720, 621, "An X-ray of the pelvis. A bright white triangle in the middle is dye filling the uterus. A thin white line runs out from each upper corner and ends in a small white patch on each side.", "Hysterosalpingography. The dye shows white: it fills the uterus and passes along both oviducts, so neither is blocked.", "Hysterosalpingography_Normal.png", "Jmarchn", ["CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"], "Resized and converted to WebP")]],
        ["c", "tubes", "Which test shows whether the oviducts are blocked?", "Hysterosalpingography.",
          [["Semen analysis.", "Semen analysis examines sperm."], ["A progesterone blood test.", "Progesterone shows whether ovulation happened."], ["A BMI measurement.", "BMI compares mass with height."]],
          "The dye outlines the uterus and oviducts on an X-ray, so a blockage is seen.", "Which test uses a dye and X-rays?"],
        ["c", "read-dye-xray-sides", "Use the report and the first X-ray to help you. What does this X-ray suggest?", "One oviduct may be blocked.",
          [["Both oviducts may be blocked.", "The report says that dye passes along one oviduct and comes out of its far end, so that oviduct is open."], ["Both oviducts are open.", "If both were open, dye would be seen on both sides, as it is in the first X-ray."], ["Ovulation has not happened.", "This X-ray shows where the dye goes. Hormone tests show whether ovulation has happened."]],
          "On one side, a thin white line of dye runs from the uterus along the oviduct, so that oviduct is open. On the other side, no dye leaves the uterus, so that oviduct may be blocked. Pregnancy is still possible, because one oviduct is open.", "Compare the two sides of the uterus. Is there dye on both sides?",
          R(mic + "radiopaedia-one-blocked-oviduct-hysterosalpingogram.webp", 760, 571, "An X-ray of the pelvis. A ridged white rod comes up from the bottom. Above it, in the middle, is a bright white shape that is wide at the top and narrow at the bottom. On the right of the image, a thin, wavy white line runs from the top corner of this shape and becomes thicker. There is no white line on the left.", "An X-ray of a different person, taken after dye was put into the uterus. The ridged white rod is the instrument used to put in the dye. The large white shape above it is dye inside the uterus.", 35635, "Kewal Arunkumar Mistry", "Cropped and converted to WebP; report reworded in simpler language"),
          { heading: "Part of the X-ray report says:", lines: ["The uterus is normal.", "Dye passes along one oviduct and comes out of its far end.", "No dye is seen in the other oviduct."],
            note: ["Look at each side of the large white shape. In the first X-ray, a thin white line of dye runs out from both sides.", "On the right of this X-ray, the line of dye is very thin near the uterus. It gets thicker further along the oviduct."] }],
        ["w", "first-tests", "Explain why clinicians often begin with semen analysis or a hormone test rather than laparoscopy.",
          ["They are simple and carry little or no risk.", "Laparoscopy is an operation under anaesthetic, so it carries more risk.", "The first results can help the team decide whether a further investigation would add useful evidence."],
          "Semen analysis and blood tests are simple and carry almost no risk. Laparoscopy involves surgery and an anaesthetic. Clinicians weigh its risks against the information it could add for that person.", "Compare the risks of the tests."]
      ] },
    { k: "f175/4.1.treatments", p: "a4", t: "Which treatment suits which cause of infertility?",
      g: "Match medical treatment, surgery and donation to the cause of infertility, and describe how assisted reproduction is regulated.",
      h: ["The treatment depends on the cause.", "Medicines can start ovulation; surgery can remove fibroids or unblock oviducts.", "The HFEA licenses clinics, and written consent is required."],
      s: [
        ["i", "options", "Medical treatment, surgery and donation", [
          "The treatment depends on the cause of infertility. When an ovary does not release an egg, a fertility medicine such as clomiphene may help ovulation occur. FSH acts directly on the ovary to stimulate follicle growth. If an egg is released, it can then meet a sperm. Metformin can help some women with polycystic ovary syndrome to ovulate.",
          "Repairing a blocked oviduct may allow sperm and egg to meet. A fibroid that distorts the uterine cavity may interfere with implantation. Surgery can remove a fibroid or tissue affected by endometriosis. If a person makes no eggs or no sperm, donated eggs or sperm can be used. Medicines are less invasive than surgery, but they can lead to twins or triplets, because more than one egg may be released."]],
        ["c", "ovulate", "A woman is not ovulating but her oviducts are open. Which treatment addresses the failure to release an egg?", "Medicine to start ovulation.",
          [["Surgery on the oviducts.", "The oviducts are open, so surgery is not needed."], ["Using donated sperm.", "The cause here is ovulation, not sperm."], ["Removing the uterus.", "That would make pregnancy impossible."]],
          "Stimulating ovulation may allow the ovary to release an egg. The oviducts are already open.", "What is the cause in this case?"],
        ["i", "rules", "Regulation and ethics", [
          "In the UK, the Human Fertilisation and Embryology Authority (HFEA) licenses and inspects fertility clinics, sets rules such as limits on the number of embryos transferred, and publishes each clinic's success rates so that patients can compare them. In England, NICE publishes clinical guidance and local NHS commissioners decide what treatment is funded.",
          "The law requires written consent for the use and storage of eggs, sperm and embryos. Ethical questions include what happens to unused embryos, and the right of people born from donated eggs or sperm to find out who the donor was."]],
        ["c", "hfea", "Which body licenses and inspects UK fertility clinics?", "The HFEA.",
          [["NICE.", "NICE publishes guidance on treatments."], ["The integrated care board (ICB).", "In England, the board makes local NHS funding decisions."], ["The GP surgery.", "A GP refers patients but does not license clinics."]],
          "The HFEA is the regulator for fertility treatment and embryo research.", "Which body's name includes fertilisation and embryology?"],
        ["w", "success-rates", "Explain how published HFEA success rates help a couple who are choosing a clinic.",
          ["They can compare clinics using the same measure.", "They can look at rates for people of a similar age or treatment.", "So their choice is informed, though a rate is an average and not a promise."],
          "The HFEA publishes success rates for every licensed clinic, measured in the same way, so the couple can compare clinics fairly for people of their age and treatment. A rate is an average, so it guides the choice but does not promise an outcome.", "What can they compare?"]
      ] }
  ]);
})();
