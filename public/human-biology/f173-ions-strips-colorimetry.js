/* OCR F173 3.1 (reagent test strips), 3.2.1 (cation and anion tests), 3.5.2 (colorimetry).
   Photographs: Wikimedia Commons (CC BY-SA, credited on each), Mr R Meade (with permission), and the site author's own images.
   Level 3 drafts for teacher review. */
(function () {
  "use strict";
  const L = window.KeystoneHumanLessons, FK = window.KeystoneHumanFlowKit, T = window.KeystoneHumanTeaching;
  if (!L || !FK || !T) return;
  const cm = "https://commons.wikimedia.org/wiki/File:";
  const sa3 = "https://creativecommons.org/licenses/by-sa/3.0/", sa4 = "https://creativecommons.org/licenses/by-sa/4.0/";
  const docsMeade = "/terms/";
  const docsSrc = "/terms/";
  const a = "/assets/contributed-photos/";
  const common = (file, page, width, height, alt, caption, credit, licence, licenceUrl, changes) => ({ src: a + file, width, height, alt, caption, source: cm + page, credit, licence, licenceUrl, changes });
  const meade = (file, width, height, alt, caption) => ({ src: a + file, width, height, alt, caption, source: docsMeade, credit: "Mr R Meade, with permission", licence: "Used with permission", licenceUrl: docsSrc, changes: "Resized" });
  const own = (src, width, height, alt, caption, changes) => ({ src, width, height, alt, caption, source: docsSrc, credit: "Image by the site author", licence: "Used by the author", licenceUrl: docsSrc, changes });

  const cuOH = () => common("ion-test-copper-hydroxide-precipitate.webp", "Precipitado.jpg", 960, 716,
    "A test tube in a wooden rack. Dark blue swirls of solid sink through a pale blue-green liquid. Two clear tubes stand blurred on either side.",
    "Sodium hydroxide added to a copper(II) solution: a blue precipitate forms and sinks in swirls.", "José Furtado", "CC BY-SA 4.0", sa4, "Resized");
  const hydroxides = () => common("ion-test-hydroxide-precipitates-fe-cr-al-ni.webp", "Hydroxidniederschlaege.jpg", 633, 182,
    "Two panels of test tubes. Left: four tubes of pale solutions. Right: four tubes labelled Fe(OH)3, Cr(OH)3, Al(OH)3 and Ni(OH)2 containing a dark red-brown solid, a yellow-green liquid, a white cloudy liquid and a pale green-blue liquid.",
    "Hydroxide precipitates differ in colour. Fe(OH)\u2083 is red-brown, Al(OH)\u2083 is white and Ni(OH)\u2082 is pale green. Chromium is not in this specification.", "Wächter", "CC BY-SA 3.0", sa3, "None");
  const flames = () => common("flame-colours-nine-metal-salts.webp", "Coloured_flames_of_methanol_solutions_of_metal_salts_and_compounds.jpg", 960, 720,
    "Nine small metal cans in a row in a dark room, each with a flame. From left to right the flames are pink, pink-red, orange, bright yellow, white-blue, green, blue-green, blue-violet and lilac.",
    "Flame colours of nine metal salts in methanol. The photographer lists, left to right: lithium, strontium, calcium, sodium, barium, a boron compound, copper, caesium and potassium chlorides.", "Hegelrast", "CC BY-SA 4.0", sa4, "Resized");
  const halides = () => common("ion-test-silver-halide-precipitates.webp", "Silberhalogenide.jpg", 960, 720,
    "Three tubes in a wooden rack against a dark background, each labelled by hand: AgCl, AgBr and AgI. The liquids are milky white, pale cream and pale yellow.",
    "Silver halide precipitates. Left to right: silver chloride (white), silver bromide (cream) and silver iodide (pale yellow).", "Rrausch1974", "CC BY-SA 3.0", sa3, "Resized");
  const halides2 = () => common("ion-test-silver-halides-second-photo.webp", "Halides_(I-,_Br-,_Cl-_)_colour_test_with_AgNO3.jpg", 960, 720,
    "Three test tubes in a metal rack in a school laboratory. The left tube holds a pale yellow-green liquid, the middle tube a blue-green liquid and the right tube a milky white liquid.",
    "A second photograph of silver halide precipitates, listed by the photographer as iodide, bromide and chloride. The colours look different from the first photograph because lighting changes how colour is recorded.", "Ciencies007", "CC BY-SA 4.0", sa4, "Resized");

  const still = (n, width, height, alt, caption) => ({ src: "/assets/own-photos/bank/own-" + n + ".webp", width, height, alt, caption, source: docsSrc, credit: "Author's own photograph", licence: "Used by the author", licenceUrl: docsSrc, changes: n > 298 ? "Video still, cropped" : "Video still" });
  const drawn = (file, width, height, alt, caption) => ({ src: "/assets/diagram-bank/" + file, width, height, alt, caption, source: docsSrc, credit: "Drawn for Narajos", licence: "Used by the author", licenceUrl: docsSrc, changes: "Original figure" });
  function lesson(key, title, goal, explain, takeHome) { const l = { title, goal, revision: 1, practice: "a3", explain, takeHome }; L[key] = l; return l; }

  // ------------------------------------------------------------ 3.1 reagent strips
  (function () {
    const key = "f173/3.1.strips";
    const l = lesson(key, "What do reagent test strips tell us, and how far can we trust them?",
      "Say what a strip measures, how it is used and read, its advantages and limits, and what a result can point to.",
      ["A reagent strip has small pads, each designed to respond to a particular analyte or property, such as glucose or acidity. The strip is dipped in the sample, then the pad colours are compared with a chart after a set time. Urine strips can test for pH, glucose, protein, ketones, blood, leukocytes and nitrite.",
       "Strips give a quick, cheap, semi-quantitative answer without a laboratory. Their limits are sensitivity, colour judged by eye, and results that depend on correct timing and storage."],
      ["Match each pad to its own chart row at the specified time.",
       "Strips are quick and cheap but only semi-quantitative, and small amounts may be missed.",
       "A result can flag a possible problem. Other tests and clinical findings help establish the cause."]);
    const kit = FK.begin(key);
    kit.finish([
      { type: "input", key: "use", heading: "How a strip is used and read", paragraphs: [l.explain[0],
        "Dip the strip briefly, remove the excess, then read each pad at the time on the chart. Each pad has its own scale. A pH pad gives a pH value; a ketone pad might give a category such as trace. Colours and reading times depend on the product. Wear gloves, treat the sample as a biological hazard and put the used strip in the waste the setting requires, such as clinical waste."],
        photos: () => [own("/assets/clinical-photos/urine-test-strip.webp", 640, 640,
          "A gloved hand holds a strip with coloured pads over a clear cup of urine. A tub with a colour chart stands in the background.",
          "A urine strip. The pad colours are compared with the chart on the tub.", "Used at 640 px")] },
      { type: "ask", id: "strip-time", q: kit.choice("strip-time", "Interpret", "A student reads the strip pads a minute after the chart's set time. What is the main risk?", 1, [
        ["The strip will have used up all the sample.", "The pads do not run out of sample; the colour keeps changing."],
        ["The colours may no longer match the chart.", ""],
        ["The reagents will become harmful to touch.", "Timing affects the colour, not how hazardous the strip is."]
      , ["The strip will give a result for another person.", "Timing does not change whose sample was tested."]], "Pad colours keep developing, so a reading at the wrong time can match the wrong box on the chart.", ["What do the colours do over time?"], "Revisit the paragraph on how a strip is used.") },
      { type: "input", key: "meaning", heading: "What a result can point to", paragraphs: [l.explain[1],
        "Glucose in urine can point to raised blood glucose, as in diabetes mellitus. Protein can point to kidney damage. Ketones can point to uncontrolled diabetes or fasting. Leukocytes and nitrite can point to a urinary tract infection. Each result needs follow-up, because other causes exist."] },
      { type: "ask", id: "strip-limit", q: kit.choice("strip-limit", "Choose", "Which is a limit of reagent strips compared with a laboratory test?", 0, [
        ["Colour is judged by eye, so results are rough.", ""],
        ["Strips need a hospital laboratory to be read.", "Strips are read at the point of care without a laboratory."],
        ["Strips can only test one sample a week.", "Strips are quick, and the number of tests is not restricted this way."]
      , ["Strips cannot detect glucose in any urine sample.", "Urine strips do have a pad that detects glucose."]], "Comparing colours by eye is subjective and gives a range, not a precise concentration. Sensitivity may also be lower.", ["Who reads the colour, and how?"], "Revisit the paragraph on what a result can point to.") },
      { type: "input", key: "other", heading: "Strips for hormones and antibodies", paragraphs: [
        "Some strips detect large molecules. A rapid test cassette uses antibodies that bind a target such as a hormone, and a coloured line shows the result. For the cassette shown, a control line is required for a valid reading. A line at the test mark shows the target was detected.",
        "Check what the strip detects. A pregnancy strip uses antibodies to detect the hormone hCG. On an antibody test the target is an antibody in the sample. A valid negative result can occur if the target is below the detection limit."],
        photos: () => [own(a + "rapid-test-cassette-control-line-only.webp", 720, 960,
          "A white plastic test cassette on a wooden surface, with a sample well at the bottom and a window above. One dark line is at the control mark and nothing is at the test mark.",
          "A rapid test cassette with a line at the control mark only. The test worked and the target was not detected.", "Resized")] },
      { type: "ask", id: "strip-written", heading: "Try it yourself", q: T.written(
        "A urine strip shows glucose. Explain why a clinic sends a blood test before diagnosing diabetes.",
        ["The strip only roughly measures glucose.", "Other conditions can also put glucose in urine.", "An appropriate blood test gives evidence about blood glucose control."],
        "The strip is only a rough, screening result and other conditions can cause glucose in urine. A suitable blood test assesses blood glucose control. The result is interpreted using diagnostic criteria.",
        ["Is a strip a screen or a confirmation?"]) }
    ]);
  })();

  // ------------------------------------------------------------ 3.2.1 cations
  (function () {
    const key = "f173/3.2.1.cations";
    const l = lesson(key, "How can we identify positive ions (cations)?",
      "Choose and read a hydroxide, ammonium or flame test for the cations in the specification.",
      ["Many cations are found by adding sodium hydroxide solution. Several form a coloured or white solid called a precipitate. Adding excess sodium hydroxide can dissolve some of them. Al\u00b3\u207a gives a white precipitate that dissolves in excess. Ca\u00b2\u207a and Mg\u00b2\u207a give white precipitates that do not. Cu\u00b2\u207a gives a pale blue precipitate. Fe\u00b2\u207a gives a green precipitate that turns brown in air, and Fe\u00b3\u207a gives a red-brown precipitate. Ni\u00b2\u207a gives a green precipitate and Mn\u00b2\u207a a pale precipitate that darkens in air.",
       "Other cations need different tests. Warming NH\u2084\u207a with sodium hydroxide gives ammonia gas, which turns damp red litmus blue. Na\u207a and K\u207a form no precipitate, so a flame test is used: sodium ions give a yellow flame and potassium ions give a lilac flame. A low pH indicates an acidic solution."],
      ["Sodium hydroxide gives precipitates whose colour, and whether they dissolve in excess, identify many cations.",
       "Ammonium gives ammonia gas on warming with sodium hydroxide; sodium and potassium are found by flame colour.",
       "Tests have hazards and errors; small amounts may be missed, and mixed ions can give confusing results."]);
    const kit = FK.begin(key);
    kit.finish([
      { type: "input", key: "hydroxide", heading: "The sodium hydroxide test", paragraphs: [l.explain[0],
        "Add a few drops of sodium hydroxide to the solution, note the precipitate, then add more to see whether it dissolves. If both calcium and magnesium are possible, a white solid remaining in excess does not distinguish them. Sodium hydroxide is corrosive, so wear eye protection."],
        photos: () => [cuOH(), hydroxides()] },
      { type: "ask", id: "excess", q: kit.choice("excess", "Interpret", "A white precipitate forms with sodium hydroxide and dissolves when more is added. Which ion fits?", 2, [
        ["Mg\u00b2\u207a, because magnesium hydroxide is a white solid.", "A magnesium precipitate is white but stays when more sodium hydroxide is added."],
        ["Cu\u00b2\u207a, because copper salts give a precipitate.", "A copper precipitate is pale blue, not white."],
        ["Al\u00b3\u207a, whose precipitate dissolves in excess.", ""]
      , ["Fe³⁺, because iron(III) hydroxide is brown.", "A brown precipitate is not white, and it does not dissolve in excess."]], "White precipitates that dissolve in excess sodium hydroxide point to aluminium. Calcium and magnesium precipitates stay.", ["Which white precipitate dissolves in excess?"], "Revisit the paragraph on the sodium hydroxide test.") },
      { type: "ask", id: "iron", q: kit.choice("iron", "Interpret", "A green precipitate forms with sodium hydroxide and turns brown at the surface. Which ion fits?", 0, [
        ["Fe\u00b2\u207a, which is slowly oxidised in air.", ""],
        ["Fe\u00b3\u207a, because it is brown.", "Fe\u00b3\u207a gives a red-brown precipitate straight away, not green first."],
        ["Cu\u00b2\u207a, because its colour changes.", "A copper precipitate is pale blue and does not turn brown."]
      , ["Al³⁺, because its precipitate is white.", "A white precipitate would not be green or turn brown."]], "Green Fe(OH)\u2082 is oxidised by air and turns brown, so the green precipitate means iron(II).", ["What colour is the precipitate before it changes?"], "Revisit the paragraph on the sodium hydroxide test.") },
      { type: "input", key: "gas", heading: "Ammonium, sodium and potassium", paragraphs: [l.explain[1],
        "Test a clean loop first. A yellow flame before any sample is added suggests contamination. Check known sodium and potassium samples for comparison. A strong yellow flame can mask a lilac one.",
        "A flame test uses a clean wire dipped in the sample. Sodium's yellow can hide other colours, so a mixture can be misleading. Calcium burns orange-red and copper blue-green."],
        photos: () => [flames()] },
      { type: "ask", id: "flame", q: kit.choice("flame", "Choose", "A sample gives a lilac flame. Which ion is most likely?", 1, [
        ["Na\u207a, because sodium gives a lilac flame.", "Sodium gives a bright yellow flame."],
        ["K\u207a, because potassium gives a lilac flame.", ""],
        ["Ca\u00b2\u207a, because calcium gives a lilac flame.", "Calcium gives an orange-red flame."]
      , ["Cu²⁺, because copper gives a lilac flame.", "Copper gives a blue-green flame, not a lilac one."]], "Potassium burns lilac and sodium yellow. Sodium can hide the lilac, so look carefully.", ["Which ion goes with lilac?"], "Revisit the paragraph on flame tests.") },
      { type: "ask", id: "ammonium", heading: "Try it yourself", q: T.written(
        "Describe the test for ammonium ions and what you would see if they are present.",
        ["Warm the sample with sodium hydroxide solution.", "Ammonia gas is given off.", "The gas turns damp red litmus paper blue."],
        "Warm the sample with sodium hydroxide solution and hold damp red litmus paper in the gas. If ammonium is present, ammonia is released and the paper turns blue.",
        ["What gas is released, and what does it do to litmus?"]) }
    ]);
  })();

  // ------------------------------------------------------------ 3.2.1 anions
  (function () {
    const key = "f173/3.2.1.anions";
    const l = lesson(key, "How do we test for anions?",
      "Choose and read the standard tests for carbonate, halide, sulfate and nitrate ions.",
      ["Dilute acid reacts with carbonate ions to release carbon dioxide. The gas turns limewater cloudy. For halides, add dilute nitric acid, then silver nitrate. Chloride gives a white precipitate and iodide a pale yellow one. Bromide, which is not in the specification, gives cream.",
       "For sulfate, add dilute hydrochloric acid, then barium chloride. A white precipitate shows sulfate. For nitrate, warm with sodium hydroxide and aluminium foil: ammonia is given off and turns damp red litmus blue. Hydroxide ions make the sample alkaline. With acidified ammonium molybdate and gentle warming, phosphate gives a yellow precipitate."],
      ["Acid first, then the reagent: nitric acid and silver nitrate for halides, hydrochloric acid and barium chloride for sulfate.",
       "Carbonate fizzes with acid and the gas turns limewater cloudy; nitrate gives ammonia with sodium hydroxide and aluminium foil.",
       "Small amounts may be missed, colours depend on lighting, and silver and barium salts are hazardous."]);
    const kit = FK.begin(key);
    kit.finish([
      { type: "input", key: "halide", heading: "Halides: silver nitrate", paragraphs: [l.explain[0],
        "Nitric acid removes interfering carbonate without introducing chloride. Hydrochloric acid would supply chloride and could produce a false positive. Silver nitrate stains skin and is harmful, so wear gloves and eye protection. Colours are judged by eye and depend on lighting."],
        photos: () => [halides(), halides2()] },
      { type: "ask", id: "iodide", q: kit.choice("iodide", "Interpret", "Dilute nitric acid and silver nitrate give a pale yellow precipitate. Which ion fits?", 1, [
        ["Chloride, because its precipitate is white.", "A chloride precipitate is white, not pale yellow."],
        ["Iodide, because its precipitate is pale yellow.", ""],
        ["Sulfate, because it gives a precipitate.", "Sulfate is tested with barium chloride, not silver nitrate."]
      , ["Carbonate, because it fizzes with the acid.", "Carbonate is removed by the acid and gives no yellow precipitate."]], "Silver iodide is pale yellow. Silver chloride is white.", ["Which silver halide is yellow?"], "Revisit the paragraph on halides.") },
      { type: "input", key: "others", heading: "Carbonate, sulfate and nitrate", paragraphs: [l.explain[1],
        "A known sulfate solution should give a white precipitate under the same conditions. A reagent blank using distilled water should stay clear. Soluble barium salts are toxic. Sulfate and carbonate both give white precipitates with some reagents, which is why the order of reagents and the acid matter."] },
      { type: "ask", id: "carbonate", q: kit.choice("carbonate", "Choose", "Dilute acid added to a sample makes it fizz. The gas turns limewater cloudy. Which ion is present?", 2, [
        ["Sulfate, because barium chloride is needed.", "Sulfate does not fizz; it gives a white precipitate with barium chloride."],
        ["Nitrate, because ammonia would be given off.", "Nitrate gives ammonia with sodium hydroxide and aluminium foil, not fizzing with acid."],
        ["Carbonate, because carbon dioxide is released.", ""]
      , ["Chloride, because silver nitrate is needed.", "Chloride does not give a gas with dilute acid."]], "Acid and carbonate release carbon dioxide, which turns limewater cloudy.", ["Which gas turns limewater cloudy?"], "Revisit the paragraph on carbonate.") },
      { type: "ask", id: "sulfate-order", heading: "Try it yourself", q: T.written(
        "Describe how to test for sulfate ions and say why acid is added before the barium chloride.",
        ["Add dilute hydrochloric acid, then barium chloride solution.", "A white precipitate shows sulfate.", "The acid removes carbonate, which would also form a white precipitate."],
        "Add dilute hydrochloric acid and then barium chloride. A white precipitate shows sulfate. The acid first removes carbonate, which would also give a white precipitate with barium and give a false positive.",
        ["Which other ion gives a white precipitate with barium?"]) }
    ]);
  })();

  // ------------------------------------------------------------ 3.5.2 colorimetry
  (function () {
    const key = "f173/3.5.2.colorimetry";
    const l = lesson(key, "How does a colorimeter find a concentration?",
      "Explain blanks, wavelength choice, serial dilution and calibration curves, and read a concentration from one.",
      ["A colorimeter shines light of one chosen wavelength through a coloured solution in a cuvette and measures how much is absorbed. A deeper colour absorbs more, so the absorbance is higher. The wavelength is chosen as the one the solution absorbs most, which is usually a colour opposite its own: a red solution absorbs blue-green light best.",
       "A blank contains everything except the coloured substance and sets the instrument to zero. Standards of known concentration are made by serial dilution, and their absorbances are plotted as a calibration curve. Read across from the unknown absorbance to the curve, then down to the concentration axis. If a sample was diluted from 1 mL to 4 mL, multiply the concentration read from the curve by four to recover its original concentration."],
      ["Choose the wavelength that the solution absorbs most; zero the instrument with a blank.",
       "Make standards by serial dilution and plot absorbance against concentration to give a calibration curve.",
       "Read the unknown's absorbance on the curve to find its concentration. If a reading exceeds the highest standard, dilute by a known factor and measure again."]);
    const kit = FK.begin(key);
    kit.finish([
      { type: "input", key: "how", heading: "Absorbance, blanks and wavelength", paragraphs: [l.explain[0],
        "Handle the cuvette by its frosted sides, wipe the clear sides and keep the same orientation each time. Fingerprints and suspended particles can reduce the light reaching the detector. The apparent absorbance can rise even when the dye concentration stays the same."],
        photos: () => [meade("colorimeter-reading-green-sample.webp", 960, 720,
          "A green liquid in a clear tube stands in the well of a white colorimeter with a digital display. Beside it is a digital stop-clock.",
          "A coloured sample in a colorimeter. The display shows the absorbance reading.")] },
      { type: "ask", id: "blank", q: kit.choice("blank", "Choose", "What does a blank do in colorimetry?", 0, [
        ["It sets the reading to zero without the coloured substance.", ""],
        ["It makes the unknown sample more concentrated in the cuvette.", "A blank has none of the coloured substance and does not change the sample."],
        ["It chooses the wavelength of light automatically for you.", "The wavelength is selected separately, based on which light the solution absorbs most."]
      , ["It warms the cuvette to the right temperature first.", "A blank does not heat the cuvette; it sets the zero."]], "The blank holds the solvent and every reagent but not the coloured substance, so only the substance's absorbance is measured.", ["What is left out of a blank?"], "Revisit the paragraph on blanks.") },
      { type: "input", key: "cuvette", heading: "The cuvette, the blank and the reading", paragraphs: ["The sample goes in a cuvette, a small clear container that the light passes through. With a blank in place, the colorimeter is set to zero absorbance. Some colorimeters can also show percentage transmission (%T): the share of the light that passes through."],
        photos: () => [still(295, 1280, 720, "A hand holds an empty clear square-sided cuvette beside a white colorimeter. A black handheld colorimeter lies to the left.", "A cuvette, held beside two kinds of colorimeter."),
          still(296, 1280, 720, "A white colorimeter shows 0.00 Abs on its screen. A black handheld colorimeter lies beside it.", "The screen reads 0.00 Abs: zero absorbance."),
          still(298, 1280, 720, "A white colorimeter shows 100 %T and a black handheld colorimeter shows 98.3 T.", "Readings of percentage transmission: 100 %T and 98.3 T."),
          drawn("colorimetry-transmission-absorption-scales.svg", 660, 420, "A table: transmission 100%, 10% and 1% match absorbance 0.00, 1.00 and 2.00.", "Less light transmitted means a higher absorbance.")] },
      { type: "ask", id: "transmission", q: kit.choice("transmission", "Calculate", "A display shows 93 %T. What does this mean?", 0, [
        ["93% of the light passes through.", ""],
        ["93% of the light is absorbed here.", "%T is transmission, the light that gets through."],
        ["The solution is 93% pigment.", "The reading is about light, not the percentage of pigment."]
      , ["93 units of light are made.", "A colorimeter measures light passing through; it does not make light units."]], "Transmission is the share of light passing through, so only 7% is absorbed or scattered.", ["What does the T stand for?"], "Revisit percentage transmission.") },
      { type: "input", key: "wavelength", heading: "Why the colour of light matters", paragraphs: ["The two readings below come from the same handheld colorimeter, first with red light and then with green light, taken to be on the same sample. Less green light gets through, so this sample absorbs green more than red. Choosing the colour that is absorbed most makes small differences in concentration easier to detect. A spectrophotometer lets you choose an exact wavelength, so it can be more sensitive than a simple colorimeter with a few filters or lamps."],
        photos: () => [still(299, 560, 720, "A black handheld colorimeter with red light in its well. The screen shows 97.5 T.", "Red light: 97.5 T."),
          still(300, 560, 720, "A black handheld colorimeter with green light in its well. The screen shows 74.0 T.", "Green light: 74.0 T."),
          drawn("colorimetry-pigment-concentration.svg", 660, 420, "Three cuvettes with 0, 50 and 100 per cent pigment. More pigment means fewer light arrows get through.", "More pigment: less light transmitted and more absorbed.")] },
      { type: "ask", id: "best-light", q: kit.choice("best-light", "Choose", "A sample reads 97.5 %T with red light and 74.0 %T with green light. Which light should be used?", 0, [
        ["Green, as more of it is absorbed.", ""],
        ["Red, as more of it gets through.", "Light that mostly passes through changes little with concentration."],
        ["Either, as both give a number.", "The colour that is absorbed most gives the most useful readings."]
      , ["Neither, as white light is best.", "White light includes colours the sample does not absorb, so it is less sensitive."]], "Green light is absorbed more, so changes in concentration give bigger changes in the reading.", ["Which light had less getting through?"], "Revisit the colour of light.") },
      { type: "input", key: "curve", heading: "Standards and the calibration curve", paragraphs: [l.explain[1],
        "Serial dilution means taking a measured volume of a solution, adding a measured volume of water, mixing, and repeating. Pipetting errors build up from one tube to the next. Teaching data below are invented for practice."],
        photos: () => [own(a + "red-tubes-colour-gradient.webp", 960, 720,
          "Four test tubes in a white wire rack. The liquid in them is red, from pale on the left to deep red on the right. The bench behind is speckled grey.",
          "Standards of increasing concentration. Deeper colour means more of the coloured substance, but the concentrations were not recorded for this photograph.", "Resized"),
          own(a + "calibration-curve-worked-example.webp", 720, 520,
          "A graph of absorbance against concentration. Five blue points lie on a straight line rising from zero. A dashed red line goes across from absorbance 0.36 to the line, then down to a concentration of 48.",
          "A calibration curve drawn from invented teaching data. An unknown with absorbance 0.36 reads as 48 mmol/dm\u00b3.", "Drawn for this lesson")] },
      { type: "ask", id: "read-curve", q: kit.choice("read-curve", "Calculate", "On this curve, absorbance 0.15 is 20 mmol/dm\u00b3 and 0.30 is 40. What is the concentration for absorbance 0.45?", 2, [
        ["45 mmol/dm\u00b3, the same number as the absorbance.", "The axes use different units, so the numbers are not equal."],
        ["30 mmol/dm\u00b3, halfway between the two points.", "The line keeps rising, so 0.45 is beyond the 0.30 point."],
        ["60 mmol/dm\u00b3, the next step on the line.", ""]
      , ["15 mmol/dm³, below the first point given.", "0.45 is above 0.30, so the concentration is above 40."]], "Every 0.15 of absorbance adds 20 mmol/dm\u00b3, so 0.45 is 60.", ["How much does concentration rise for each 0.15 of absorbance?"], "Revisit the calibration curve.") },
      { type: "ask", id: "colorimetry-written", heading: "Try it yourself", q: T.written(
        "A student's unknown sample has an absorbance far above the highest standard. Explain what to do and why.",
        ["Dilute the sample and measure again.", "The reading is beyond the range of the calibration curve, so it cannot be read reliably.", "Multiply the result by the dilution factor."],
        "Dilute the sample so its reading falls within the standards, measure again and multiply the result by the dilution factor. A reading beyond the curve cannot be read reliably.",
        ["What range of readings does the calibration curve cover?"]) }
    ]);
  })();
})();
