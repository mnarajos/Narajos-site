/* OCR Biology A: hidden working copy; scientific review is in progress. */
window.OcrTestsCopy = {
  "concept": {
    "id": "tests",
    "title": "Biochemical tests",
    "spec": "OCR H420 2.1.2(q,r)",
    "needs": [
      "sugars"
    ],
    "key": [
      "<b>Reducing sugars</b> (all monosaccharides and some disaccharides, such as maltose and lactose): heat with Benedict’s reagent; a coloured precipitate is positive, ranging from green to brick-red depending on concentration and conditions.",
      "<b>Non-reducing sugars</b> (such as sucrose): if Benedict’s stays blue, heat a new sample with dilute hydrochloric acid, neutralise with sodium hydrogencarbonate, then heat with Benedict’s reagent again.",
      "<b>Starch</b>: iodine/potassium iodide solution turns from orange to blue-black. <b>Lipids</b>: emulsion test – shake with ethanol, then add water; a white emulsion forms. <b>Proteins</b>: biuret test turns purple.",
      "A dilution series of glucose and a colorimeter give a <b>calibration curve</b>, used to estimate the concentration of an unknown sample within the validated range. The standards, blank and measurement method must match the sample method.",
      "<b>Interpret the evidence.</b> Use working positive and negative controls. A negative result means the target was not detected under those conditions, not proof that none is present. Benedict’s detects reducing sugars rather than glucose alone; lactose and its hydrolysis products can all give positive results.",
      "<b>Reagent test strips</b> can detect particular substances using a colour change. Follow the instructions for the specific strip: a test designed for one substance does not necessarily detect every reducing sugar. Strips are an example alongside the biochemical tests above.",
      "A <b>biosensor</b> combines a biological component with a detector. For example, some glucose sensors use an enzyme that reacts with glucose; the detector converts a result of the reaction into an electrical signal that can be used to estimate glucose concentration."
    ],
    "gate": "Biochemical tests can be combined with data and calibration curves in practical questions.",
    "st": 4,
    "qs": []
  },
  "takeHome": [
    "Heat with Benedict’s reagent: a coloured precipitate from green to brick-red indicates reducing sugar.",
    "If negative, hydrolyse a fresh sample with dilute acid, neutralise, then repeat Benedict’s test for non-reducing sugar.",
    "Iodine turns blue-black with starch; biuret turns purple with protein; the emulsion test produces a white emulsion with lipids.",
    "Use glucose standards and a colorimeter to make a calibration curve for estimating an unknown concentration."
  ],
  "challenge": {
    "teaching": "<p>Reducing sugars: heat with Benedict’s reagent; a coloured precipitate, from green to brick-red, is a positive result. Non-reducing sugars: if Benedict’s stays blue, boil a new sample with dilute hydrochloric acid, neutralise with sodium hydrogencarbonate, then repeat the Benedict’s test. Starch: iodine/potassium iodide turns blue-black. Lipids: emulsion test gives a white emulsion. Proteins: biuret turns purple. A calibration curve from known glucose concentrations estimates an unknown concentration.</p>",
    "tasks": {
      "te-iodine": {
        "route": "challenge",
        "title": "Which test?",
        "intro": "<p>A student wants to know whether a potato extract contains starch.</p>",
        "prompt": "Which reagent and positive result should they use?",
        "kind": "choice",
        "choices": [
          [
            "iodine",
            "Iodine/potassium iodide; orange to blue-black"
          ],
          [
            "ben",
            "Benedict’s reagent; blue to brick red"
          ],
          [
            "biuret",
            "Biuret reagent; blue to purple"
          ],
          [
            "eth",
            "Ethanol then water; white emulsion"
          ]
        ],
        "answer": "iodine",
        "hints": [
          "Benedict’s detects reducing sugars."
        ],
        "correct": "Iodine/potassium iodide turns from orange to blue-black with starch.",
        "retry": "Which test is specific to starch?",
        "model": "Iodine/potassium iodide: blue-black.",
        "teaching": "<ul><li>Biochemical tests use reagents that produce an observable result with particular substances.</li><li>Choose a test for the substance of interest and compare its result with suitable controls.</li></ul>",
        "next": "te-sucrose"
      },
      "te-sucrose": {
        "route": "challenge",
        "title": "A non-reducing sugar",
        "intro": "<p>A solution of table sugar (sucrose) stays blue when heated with Benedict’s reagent.</p>",
        "prompt": "What should the student do next to test for a non-reducing sugar?",
        "kind": "choice",
        "choices": [
          [
            "acid",
            "Boil a new sample with dilute HCl, neutralise with sodium hydrogencarbonate, then heat with Benedict’s"
          ],
          [
            "longer",
            "Heat the same tube with Benedict’s for longer"
          ],
          [
            "iodine",
            "Add iodine solution"
          ],
          [
            "biuret",
            "Add biuret reagent"
          ]
        ],
        "answer": "acid",
        "hints": [
          "Sucrose must be hydrolysed into reducing sugars first."
        ],
        "correct": "Acid hydrolyses sucrose into glucose and fructose, which are reducing sugars. Neutralising lets Benedict’s work. A positive result after hydrolysis does not identify sucrose specifically.",
        "retry": "Benedict’s detects reducing sugars directly.",
        "model": "Hydrolyse with acid, neutralise, then repeat Benedict’s. A positive result is consistent with a non-reducing sugar under these conditions; it does not identify sucrose specifically.",
        "teaching": "<ul><li>Some reagents respond to only certain kinds of sugar.</li><li>Conditions such as pH and temperature can affect a test; use a control to check that the procedure works.</li></ul>",
        "next": "te-read"
      },
      "te-read": {
        "route": "challenge",
        "title": "Use the calibration curve",
        "intro": "<p>A student made glucose solutions of known concentration, heated each with ordinary (qualitative) Benedict’s reagent, which can give a coloured precipitate with reducing sugars. Each tube was mixed and its suspension measured promptly using the same colorimeter procedure. In this simulated example, the more concentrated standards give higher readings; assume the suspension is evenly mixed and the method is valid over this range.</p><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Glucose calibration readings\"><table><caption>Absorbance after Benedict’s test (simulated)</caption><thead><tr><th scope=\"col\">Glucose / mmol dm⁻³</th><th scope=\"col\">Absorbance</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>0.00</td></tr><tr><th scope=\"row\">2</th><td>0.20</td></tr><tr><th scope=\"row\">4</th><td>0.40</td></tr><tr><th scope=\"row\">6</th><td>0.60</td></tr><tr><th scope=\"row\">8</th><td>0.80</td></tr></tbody></table></div><p>An unknown sample, tested the same way, had an absorbance of 0.46. Glucose was its only reducing sugar.</p>",
        "prompt": "Estimate the glucose concentration of the unknown sample.",
        "kind": "number",
        "answer": 4.6,
        "tolerance": 0.05,
        "unitLabel": "mmol dm⁻³",
        "hints": [
          "In this table, absorbance rises by 0.10 for each 1 mmol dm⁻³."
        ],
        "correct": "The readings are in proportion: ⟦0.46|0.10⟧ = 4.6 mmol dm⁻³, which lies between the 4 and 6 standards. In a quantitative Benedict’s method that measures remaining blue reagent, absorbance falls as glucose concentration rises, so check which reagent a question uses.",
        "retry": "Find where 0.46 lies between 0.40 and 0.60.",
        "model": "4.6 mmol dm⁻³.",
        "teaching": "<ul><li>A calibration uses known standards to relate a measured signal to concentration.</li><li>For example, if readings 0.2 and 0.4 correspond to 2 and 4 units on a straight-line calibration, a reading of 0.3 corresponds to 3 units.</li></ul>",
        "next": "te-range"
      },
      "te-range": {
        "route": "challenge",
        "title": "Outside the range",
        "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Glucose calibration readings\"><table><caption>Absorbance after Benedict’s test (simulated)</caption><thead><tr><th scope=\"col\">Glucose / mmol dm⁻³</th><th scope=\"col\">Absorbance</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>0.00</td></tr><tr><th scope=\"row\">2</th><td>0.20</td></tr><tr><th scope=\"row\">4</th><td>0.40</td></tr><tr><th scope=\"row\">6</th><td>0.60</td></tr><tr><th scope=\"row\">8</th><td>0.80</td></tr></tbody></table></div><p>A second sample gave an absorbance of 1.30.</p>",
        "prompt": "Why should the student not report a concentration from this reading?",
        "kind": "choice",
        "choices": [
          [
            "range",
            "It is outside the range of the standards, so the curve may not apply; dilute and retest"
          ],
          [
            "zero",
            "Absorbance above 1 means no glucose"
          ],
          [
            "fine",
            "It can be calculated as 13 mmol dm⁻³ with confidence"
          ],
          [
            "protein",
            "It shows the sample contains protein"
          ]
        ],
        "answer": "range",
        "hints": [
          "The highest standard was 8 mmol dm⁻³."
        ],
        "correct": "Readings beyond the highest standard cannot be relied on; dilute the sample by a known factor so it falls within the range.",
        "retry": "The calibration was only made between 0 and 8 mmol dm⁻³.",
        "model": "It is outside the calibrated range.",
        "teaching": "<ul><li>Calibration relates a measured response to known standards.</li><li>A straight-line trend is a model; experimental measurements establish where it has been checked.</li></ul>",
        "next": "te-milk"
      },
      "te-milk": {
        "route": "challenge",
        "title": "Testing milk",
        "intro": "<p>A student tests milk. Benedict’s gives a brick-red precipitate; biuret turns purple; the emulsion test gives a white emulsion; iodine stays orange.</p>",
        "prompt": "Which conclusion is supported?",
        "kind": "choice",
        "choices": [
          [
            "all",
            "Milk contains a reducing sugar, protein and lipid, but starch was not detected"
          ],
          [
            "glucose",
            "Milk contains glucose"
          ],
          [
            "nosugar",
            "Milk contains no sugar"
          ],
          [
            "starch",
            "Milk contains starch"
          ]
        ],
        "answer": "all",
        "hints": [
          "Benedict’s does not identify which reducing sugar."
        ],
        "correct": "Reducing sugar, protein and lipid were detected. Benedict’s does not identify the sugar; ordinary milk commonly contains lactose.",
        "retry": "A brick-red result shows a reducing sugar, not specifically glucose.",
        "model": "Reducing sugar, protein and lipid; no starch detected.",
        "teaching": "<ul><li>Different biochemical tests detect different classes of molecule.</li><li>A test result can indicate a class without identifying the exact molecule within that class.</li></ul>",
        "next": "te-control"
      },
      "te-control": {
        "route": "challenge",
        "title": "Use a control",
        "intro": "<p>A student tests a sports drink with Benedict’s reagent and gets no colour change. They conclude that it contains no sugar.</p>",
        "prompt": "Suggest two controls or further tests that would make the conclusion more valid. (2 marks)",
        "kind": "written",
        "hints": [
          "How would they know the reagent worked? Could the drink contain a non-reducing sugar?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Positive control: test a known glucose solution to show the Benedict’s reagent works.</li><li>Test a new sample for non-reducing sugar (acid hydrolysis, neutralise, Benedict’s again).</li><li>Negative control with water to compare colours.</li></ul><p>Any two.</p>",
        "model": "Test a known glucose solution at the same time to check that the reagent works. Then test a new sample of the drink for non-reducing sugars by boiling with acid, neutralising and repeating Benedict’s, because sucrose would give no colour change at first.",
        "teaching": "<ul><li>A positive control contains a known target and checks whether the test can produce a positive result.</li><li>For example, a known starch sample can act as a positive control when testing a reagent for starch.</li></ul>",
        "next": "te-evaluate"
      },
      "te-evaluate": {
        "route": "challenge",
        "title": "Evaluate the conclusion",
        "intro": "<p>A student’s food sample gives a negative emulsion test. She concludes: “This food contains no fat at all.”</p>",
        "prompt": "Evaluate her conclusion. (3 marks)",
        "kind": "written",
        "hints": [
          "Is a negative result proof of absence?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>A negative result means lipid was not detected under these conditions.</li><li>There may be too little lipid to detect / the test is not very sensitive.</li><li>No positive control was mentioned, so it is not known the test worked; the test is qualitative only.</li></ul><p>Any three.</p>",
        "model": "A negative result only means lipid was not detected. A small amount might be below the level the test can detect, and without a positive control we do not know the test was done correctly. The emulsion test is qualitative, so “no fat at all” is not justified.",
        "teaching": "<ul><li>Tests have detection limits, and sampling or preparation can affect the result.</li><li>Positive and negative controls check different parts of an investigation.</li></ul>",
        "next": null
      }
    },
    "ids": [
      "te-iodine",
      "te-sucrose",
      "te-read",
      "te-range",
      "te-milk",
      "te-control",
      "te-evaluate"
    ],
    "previousTask": {
      "te-sucrose": "te-iodine",
      "te-read": "te-sucrose",
      "te-range": "te-read",
      "te-milk": "te-range",
      "te-control": "te-milk",
      "te-evaluate": "te-control"
    }
  }
};
