/* OCR H420 microscopy Challenge: source and OCR review in cell-trial.md. */
window.OcrCellChallenge = {
  "teaching": "<p>An eyepiece graticule has arbitrary divisions. Calibrate it against a stage micrometer at the objective used: real length ÷ matching graticule divisions gives µm per division. Recalibrate after changing the objective.</p><p>A scale bar resizes with its image. Compare lengths in the same image units, then multiply the ratio by the bar's real length. Enlarging an image cannot recover detail that was not resolved.</p><p>Magnification compares the image and real sizes.</p><p>Magnification = size of image ÷ size of real object</p><p>Resolution is the minimum distance apart that two objects can be for them to appear as separate items. A smaller value means finer detail can be seen. Electron microscopy can show finer structure, but preparation may introduce artefacts and conventional electron microscopy does not show living cells.</p>",
  "tasks": {
    "microscope": {
      "teaching": "<ul><li>Resolution is the minimum separation at which two points can be distinguished.</li><li>A smaller resolution limit allows finer detail to be distinguished under suitable conditions.</li></ul>",
      "route": "challenge",
      "title": "Choose a microscope",
      "intro": "<p>A student wants to see the ribosomes in a liver cell. Ribosomes are about 0.025 µm across. A light microscope has a resolution of about 0.2 µm; a transmission electron microscope (TEM) has a resolution of about 0.0002 µm.</p>",
      "prompt": "Which microscope should the student use?",
      "kind": "choice",
      "choices": [
        [
          "tem",
          "The TEM, because its resolution is smaller than the size of a ribosome"
        ],
        [
          "light",
          "The light microscope, because it can magnify enough"
        ],
        [
          "either",
          "Either, if the image is enlarged enough"
        ],
        [
          "light2",
          "The light microscope, because ribosomes are coloured"
        ]
      ],
      "answer": "tem",
      "hints": [
        "Compare each resolution with 0.025 µm."
      ],
      "correct": "Ribosomes (0.025 µm) are smaller than the light microscope’s resolution (0.2 µm), so only the TEM can show them as separate structures.",
      "retry": "Enlarging an image does not improve resolution.",
      "model": "The TEM.",
      "next": "calibrate"
    },
    "magnification": {
      "teaching": "<ul><li>Magnification compares image size with actual size, using the same units.</li><li>For example, 8 mm is 8,000 µm; an 8,000 µm image of a 4 µm object has magnification 2,000.</li></ul>",
      "route": "challenge",
      "title": "Calculate the magnification",
      "intro": "<p>In an electron micrograph, a mitochondrion is 30 mm long. Its actual length is 2 µm. (1 mm = 1000 µm.)</p>",
      "prompt": "Calculate the magnification of the micrograph.",
      "kind": "number",
      "answer": 15000,
      "tolerance": 0,
      "unitLabel": "times",
      "hints": [
        "Convert 30 mm to µm first."
      ],
      "correct": "30 mm = 30,000 µm; ⟦30,000|2⟧ = ×15,000.",
      "retry": "Image size and actual size must be in the same units.",
      "model": "×15,000.",
      "next": "resolution"
    },
    "calibrate": {
      "teaching": "<ul><li>A stage micrometer has known spacing; an eyepiece graticule uses arbitrary divisions.</li><li>For example, if 10 graticule divisions match 20 µm, each represents 2 µm at that objective.</li></ul>",
      "route": "challenge",
      "title": "Calibrate the measurement",
      "intro": "<p>These measurements are simulated. The first diagram shows the eyepiece graticule and a stage micrometer at objective A. The second shows a cell measured with the same objective and eyepiece.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 262\" role=\"img\" aria-labelledby=\"micro-calib-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"micro-calib-fig-t\">Two diagrams. The first shows an eyepiece graticule numbered 0 to 20 lined up above a stage micrometer scale numbered 0 to 50 micrometres, with the 0 marks together and the 20 mark of the graticule level with the 50 micrometre mark. The second shows a cell above the same graticule, from division 1 to division 19.</title><text x=\"14\" y=\"16\" font-size=\"14\" fill=\"#000\">Eyepiece graticule, lined up</text><text x=\"14\" y=\"32\" font-size=\"14\" fill=\"#000\">with a stage micrometer</text><text x=\"12\" y=\"52\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"80\" y=\"52\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">5</text><text x=\"148\" y=\"52\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10</text><text x=\"216\" y=\"52\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">15</text><text x=\"284\" y=\"52\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">20</text><path d=\"M12 66V57\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M25.6 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M39.2 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M52.8 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M66.4 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M80 66V57\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M93.6 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M107.2 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M120.8 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M134.39999999999998 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M148 66V57\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M161.6 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M175.2 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M188.79999999999998 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M202.4 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M216 66V57\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M229.6 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M243.2 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M256.79999999999995 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M270.4 66V61\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M284 66V57\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M12 66H284\" stroke=\"#4d6f8f\" stroke-width=\"1.6\"/><path d=\"M12 78H284\" stroke=\"#8a6d3b\" stroke-width=\"1.6\"/><path d=\"M12 78V86\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"12\" y=\"102\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><path d=\"M66.4 78V86\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"66.4\" y=\"102\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10</text><path d=\"M120.8 78V86\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"120.8\" y=\"102\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">20</text><path d=\"M175.2 78V86\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"175.2\" y=\"102\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">30</text><path d=\"M229.6 78V86\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"229.6\" y=\"102\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">40</text><path d=\"M284 78V86\" stroke=\"#8a6d3b\" stroke-width=\"1.2\"/><text x=\"284\" y=\"102\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">50</text><text x=\"14\" y=\"124\" font-size=\"14\" fill=\"#000\">Stage micrometer / µm</text><text x=\"14\" y=\"158\" font-size=\"14\" fill=\"#000\">The same graticule, used to</text><text x=\"14\" y=\"174\" font-size=\"14\" fill=\"#000\">measure a cell</text><ellipse cx=\"148\" cy=\"198\" rx=\"122.39999999999999\" ry=\"15\" fill=\"#e3efdc\" stroke=\"#6b8f5e\" stroke-width=\"1.6\"/><circle cx=\"164\" cy=\"198\" r=\"7\" fill=\"#c9d9e8\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M12 232V223\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M25.6 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M39.2 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M52.8 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M66.4 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M80 232V223\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M93.6 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M107.2 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M120.8 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M134.39999999999998 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M148 232V223\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M161.6 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M175.2 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M188.79999999999998 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M202.4 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M216 232V223\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M229.6 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M243.2 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M256.79999999999995 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M270.4 232V227\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M284 232V223\" stroke=\"#4d6f8f\" stroke-width=\"1.2\"/><path d=\"M12 232H284\" stroke=\"#4d6f8f\" stroke-width=\"1.6\"/><text x=\"12\" y=\"254\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"80\" y=\"254\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">5</text><text x=\"148\" y=\"254\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10</text><text x=\"216\" y=\"254\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">15</text><text x=\"284\" y=\"254\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">20</text></svg></div></figure>",
      "prompt": "Calculate the cell length in µm.",
      "kind": "number",
      "answer": 45,
      "tolerance": 0.01,
      "unitLabel": "µm",
      "hints": [
        "Use the first diagram to find the real length of one graticule division before measuring the cell."
      ],
      "correct": "⟦50|20⟧ = 2.5 µm per division; 18 × 2.5 = 45 µm.",
      "retry": "The calibration is 50 µm for 20 divisions. Use the length of one division, then multiply by the cell’s 18 divisions.",
      "model": "(⟦50|20⟧) × 18 = 45 µm.",
      "next": "objective"
    },
    "objective": {
      "teaching": "<ul><li>Calibration relates graticule divisions to actual length at a particular objective.</li><li>Changing the objective changes the image scale, so the calibration must be checked again.</li></ul>",
      "route": "challenge",
      "title": "Change the objective",
      "intro": "<p>With objective B, 25 graticule divisions match 20 µm. The same cell now spans about 56 divisions. The original calibration for objective A was 2.5 µm per division.</p>",
      "prompt": "A student uses the objective A calibration and reports 140 µm. Explain the error and calculate the correct length. (3 marks)",
      "kind": "written",
      "hints": [
        "Does a graticule division represent the same real length after the objective changes?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>Each division now represents a different length / the student should recalibrate.</li><li>⟦20|25⟧ = 0.8 µm per division.</li><li>56 × 0.8 = 44.8 µm (about 45 µm).</li></ul>",
      "model": "The student used the wrong calibration. At B each division represents ⟦20|25⟧ = 0.80 µm, giving 56 × 0.80 = 44.8 µm (about 45 µm). Changing the objective changes the image size and the real length per division, not the cell’s size. The small difference is consistent with approximate readings; it is not evidence of growth.",
      "next": "scale"
    },
    "scale": {
      "teaching": "<ul><li>A scale bar and an object on the same image change together when the whole image is resized.</li><li>For example, an 80-pixel object beside a 40-pixel bar representing 5 µm is twice the bar length.</li></ul>",
      "route": "challenge",
      "title": "Use a resized image",
      "intro": "<figure class=\"osm-figure\"><svg viewBox=\"0 0 360 150\" role=\"img\" aria-labelledby=\"micro-scale-title micro-scale-desc\" style=\"display:block;width:100%;height:auto;color:var(--ink,#24323e)\"><title id=\"micro-scale-title\">Cell image and scale bar</title><desc id=\"micro-scale-desc\">A simplified cell outline spans 225 image pixels. The scale bar below spans 100 image pixels and represents 12 micrometres. Both are resized together.</desc><rect x=\"45\" y=\"20\" width=\"225\" height=\"55\" rx=\"27\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M45 103h100m-100-5v10m100-10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"95\" y=\"134\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"17\">12 µm</text></svg><figcaption>Schematic cell image. In the original image, cell length = 225 pixels and bar length = 100 pixels. The bar represents 12 µm. These measurements do not depend on your screen size.</figcaption></figure>",
      "prompt": "The complete image, including its bar, is enlarged by a factor of two. Calculate the cell’s actual length in µm.",
      "kind": "number",
      "answer": 27,
      "tolerance": 0.01,
      "unitLabel": "µm",
      "hints": [
        "Compare the cell and scale bar in the same image units. What happens to their ratio when both are enlarged?"
      ],
      "correct": "(⟦225|100⟧) × 12 = 27 µm. After enlargement the ratio is ⟦450|200⟧, giving the same answer.",
      "retry": "The cell is 225/100 times the scale bar’s length. The bar represents 12 µm, and both lengths double together.",
      "model": "(⟦225|100⟧) × 12 = 27 µm; enlargement leaves this ratio unchanged.",
      "next": "magnification"
    },
    "resolution": {
      "teaching": "<ul><li>A resolution limit describes the smallest separation that can be distinguished under stated conditions.</li><li>Compare the separation of the two points with each instrument’s limit, rather than comparing magnification alone.</li></ul>",
      "route": "challenge",
      "title": "Distinguish detail from enlargement",
      "intro": "<p>Two structures in a cell are 0.08 µm apart. Under the stated imaging conditions, microscope L has a resolution limit of 0.20 µm and microscope E a limit of 0.02 µm. Assume adequate contrast.</p>",
      "prompt": "Which statement is supported?",
      "kind": "choice",
      "choices": [
        [
          "e",
          "E can distinguish the points under these conditions; enlarging L’s recorded image cannot recover their separation"
        ],
        [
          "both",
          "Both distinguish the points if their images are displayed at the same large size"
        ],
        [
          "l",
          "L resolves finer detail because its resolution-limit number is larger"
        ]
      ],
      "answer": "e",
      "hints": [
        "Compare the point separation with each minimum resolvable separation."
      ],
      "correct": "0.08 µm is above E’s 0.02 µm limit but below L’s 0.20 µm limit. Display enlargement cannot supply missing recorded detail.",
      "retry": "The smaller limit allows closer points to be distinguished; display size and resolving power are different.",
      "model": "Only E can distinguish the two points under the stated conditions.",
      "next": "evaluate"
    },
    "evaluate": {
      "teaching": "<ul><li>An image provides evidence of appearance or structure; another measurement may be needed to test a process directly.</li><li>Sample choice, preparation and section orientation can affect what is visible.</li></ul>",
      "route": "challenge",
      "title": "Evaluate a structural claim",
      "intro": "<p>Researchers compare conventional transmission electron micrographs of matched treated and untreated cell samples. Treated cells show less distinct mitochondrial internal membranes. Only one independently prepared sample was examined for each condition.</p>",
      "prompt": "A student concludes that the treatment stops ATP production in every cell. Evaluate this conclusion. (3 marks)",
      "kind": "written",
      "hints": [
        "Separate what the images show from the claimed function and population-wide effect."
      ],
      "criteria": "<p>Mark points:</p><ul><li>The micrographs show a change in structure (fewer / less distinct cristae), not ATP production.</li><li>Only one sample per condition / not every cell was examined, so cannot generalise.</li><li>Preparation for electron microscopy can produce artefacts.</li><li>Measure ATP production / respiration rate in treated and untreated cells.</li></ul><p>Any three.</p>",
      "model": "The images show an apparent structural difference in the sampled sections; they do not directly measure ATP synthesis or establish an effect in every cell. Section orientation, preparation artefacts and sampling could affect appearance. Compare independently prepared biological samples under matched imaging/preparation conditions, with representative fields and appropriate untreated controls. Measure ATP production using a validated controlled assay alongside the images. Even a change in ATP content alone would not uniquely establish its rate of synthesis because ATP is also used.",
      "next": null
    }
  },
  "first": "microscope"
};
