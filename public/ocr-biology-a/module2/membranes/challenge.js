/* Working adaptation of the copied AQA Challenge; subject review continues. */
window.OcrCellChallenge = {
  "first": "me-fluid",
  "teaching": "<p>Membranes follow the fluid-mosaic model: a phospholipid bilayer (fluid, because phospholipids move) with proteins scattered through it (a mosaic). Some glycoproteins and glycolipids act as receptors or in cell recognition; cholesterol can restrict phospholipid movement and help stabilise the membrane. In a beetroot membrane investigation, damaged membranes let more red pigment leak from beetroot, measured with a colorimeter.</p>",
  "tasks": {
    "me-fluid": {
      "teaching": "<ul><li>A scientific model describes features of a structure and how it behaves.</li><li>“Fluid” concerns movement; a “mosaic” contains different components arranged together.</li></ul>",
      "route": "challenge",
      "title": "Why “fluid mosaic”?",
      "intro": "<p>Cell membranes are described by the fluid-mosaic model.</p>",
      "prompt": "Which explains the name?",
      "kind": "choice",
      "choices": [
        [
          "right",
          "Phospholipids can move (fluid); proteins are scattered like tiles (mosaic)"
        ],
        [
          "liquid",
          "Membranes are made of water (fluid) and sugars (mosaic)"
        ],
        [
          "rigid",
          "Proteins move (fluid); phospholipids are fixed (mosaic)"
        ],
        [
          "colour",
          "The membrane is liquid and multicoloured"
        ]
      ],
      "answer": "right",
      "hints": [
        "Which molecules move, and which are scattered?"
      ],
      "correct": "The phospholipids can move within the bilayer, and proteins are scattered through it like tiles in a mosaic.",
      "retry": "Think about phospholipids and proteins.",
      "model": "Moving phospholipids; scattered proteins.",
      "next": "me-read"
    },
    "me-read": {
      "teaching": "<ul><li>To find the largest change between neighbouring measurements, subtract each value from the next.</li><li>For example, in the sequence 1, 3, 4 the changes are 2 and 1.</li></ul>",
      "route": "challenge",
      "title": "Read the results",
      "intro": "<p>Beetroot cylinders were placed in water at different temperatures. A colorimeter measured how much red pigment leaked out.</p><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Beetroot pigment results\"><table><caption>Absorbance of the surrounding solution after 30 minutes (simulated)</caption><thead><tr><th scope=\"col\">Temperature / °C</th><th scope=\"col\">Absorbance</th></tr></thead><tbody><tr><th scope=\"row\">20</th><td>0.10</td></tr><tr><th scope=\"row\">40</th><td>0.14</td></tr><tr><th scope=\"row\">50</th><td>0.35</td></tr><tr><th scope=\"row\">60</th><td>0.80</td></tr><tr><th scope=\"row\">70</th><td>0.95</td></tr></tbody></table></div>",
      "prompt": "Between which two temperatures does absorbance increase the most?",
      "kind": "choice",
      "choices": [
        [
          "5060",
          "50 and 60 °C"
        ],
        [
          "2040",
          "20 and 40 °C"
        ],
        [
          "4050",
          "40 and 50 °C"
        ],
        [
          "6070",
          "60 and 70 °C"
        ]
      ],
      "answer": "5060",
      "hints": [
        "Find the biggest difference between neighbouring rows."
      ],
      "correct": "From 0.35 to 0.80: an increase of 0.45, the largest.",
      "retry": "Subtract each value from the next.",
      "model": "50 and 60 °C.",
      "next": "me-percent"
    },
    "me-percent": {
      "teaching": "<ul><li>Percentage increase compares the increase with the initial value.</li><li>For example, an increase from 20 to 30 is 10 out of 20, or 50%.</li></ul>",
      "route": "challenge",
      "title": "How much did absorbance increase?",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Beetroot pigment results\"><table><caption>Absorbance of the surrounding solution after 30 minutes (simulated)</caption><thead><tr><th scope=\"col\">Temperature / °C</th><th scope=\"col\">Absorbance</th></tr></thead><tbody><tr><th scope=\"row\">20</th><td>0.10</td></tr><tr><th scope=\"row\">40</th><td>0.14</td></tr><tr><th scope=\"row\">50</th><td>0.35</td></tr><tr><th scope=\"row\">60</th><td>0.80</td></tr><tr><th scope=\"row\">70</th><td>0.95</td></tr></tbody></table></div>",
      "prompt": "Calculate the percentage increase in absorbance from 50 °C to 60 °C. Give your answer to the nearest whole number.",
      "kind": "number",
      "answer": 129,
      "tolerance": 0.5,
      "unitLabel": "%",
      "hints": [
        "⟦0.80 − 0.35|0.35⟧ × 100."
      ],
      "correct": "⟦0.80 − 0.35|0.35⟧ × 100% = 128.6%, so 129%.",
      "retry": "Divide the increase by the 50 °C value.",
      "model": "129%.",
      "next": "me-explain"
    },
    "me-explain": {
      "teaching": "<ul><li>Cell membranes contain phospholipids and proteins.</li><li>Temperature can affect molecular movement and the structure of proteins. Link the effect to what was measured.</li></ul>",
      "route": "challenge",
      "title": "Explain the leak",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Beetroot pigment results\"><table><caption>Absorbance of the surrounding solution after 30 minutes (simulated)</caption><thead><tr><th scope=\"col\">Temperature / °C</th><th scope=\"col\">Absorbance</th></tr></thead><tbody><tr><th scope=\"row\">20</th><td>0.10</td></tr><tr><th scope=\"row\">40</th><td>0.14</td></tr><tr><th scope=\"row\">50</th><td>0.35</td></tr><tr><th scope=\"row\">60</th><td>0.80</td></tr><tr><th scope=\"row\">70</th><td>0.95</td></tr></tbody></table></div>",
      "prompt": "Explain why more pigment leaks out at 60 °C than at 20 °C.",
      "kind": "written",
      "hints": [
        "What happens to phospholipids and to proteins as temperature rises?"
      ],
      "criteria": "<p>Review points:</p><ul><li>Phospholipids gain kinetic energy and move more, so the membrane becomes more permeable / fluid.</li><li>At high temperatures, membrane proteins may denature, disrupting membrane structure and increasing permeability.</li><li>Pigment from the vacuole passes through the vacuolar and cell-surface membranes more easily, giving higher absorbance.</li></ul>",
      "model": "At higher temperature, phospholipids move more, so membranes can become more permeable. High temperatures can denature membrane proteins and increase permeability. More red pigment leaks out, so absorbance is higher.",
      "next": "me-control"
    },
    "me-control": {
      "teaching": "<ul><li>A controlled variable is kept the same to make a comparison fair.</li><li>For example, when investigating pH and enzyme activity, temperature can be kept constant.</li></ul>",
      "route": "challenge",
      "title": "Control the variables",
      "intro": "<p>A student repeats the investigation.</p>",
      "prompt": "Which variable must be kept the same so that the results are comparable?",
      "kind": "choice",
      "choices": [
        [
          "size",
          "The size of the beetroot cylinders and the volume of water"
        ],
        [
          "temp",
          "The temperature of the water"
        ],
        [
          "abs",
          "The absorbance of the solution"
        ],
        [
          "leak",
          "The amount of pigment that leaks out"
        ]
      ],
      "answer": "size",
      "hints": [
        "Temperature is the independent variable."
      ],
      "correct": "Cylinder size (surface area) and water volume affect how much pigment ends up in the solution, so they must be kept the same.",
      "retry": "Temperature is being changed on purpose.",
      "model": "Cylinder size and volume of water.",
      "next": "me-cholesterol"
    },
    "me-cholesterol": {
      "teaching": "<ul><li>Membrane fluidity describes how readily its components can move within the membrane.</li><li>The effect of cholesterol can depend on temperature, so use the conditions given.</li></ul>",
      "route": "challenge",
      "title": "Role of cholesterol",
      "intro": "<p>Cholesterol molecules sit between phospholipids in animal cell membranes.</p>",
      "prompt": "At a temperature where cholesterol restricts phospholipid movement, predict and explain the effect of removing it from an animal cell-surface membrane.",
      "kind": "written",
      "hints": [
        "What does cholesterol do to phospholipid movement?"
      ],
      "criteria": "<p>Review points:</p><ul><li>Cholesterol restricts the movement of phospholipids / makes the membrane more stable.</li><li>Without it, the membrane would be more fluid, so more permeable / substances would leak out more easily.</li></ul>",
      "model": "Under the condition stated, cholesterol restricts phospholipid movement and helps stabilise the membrane. Removing it can increase fluidity and permeability.",
      "next": "me-evaluate"
    },
    "me-evaluate": {
      "teaching": "<ul><li>Distinguish what an instrument measures from a claim about a structure that was not observed directly.</li><li>Strong conclusions require evidence that also addresses uncertainty and variation.</li></ul>",
      "route": "challenge",
      "title": "Evaluate the conclusion",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Beetroot pigment results\"><table><caption>Absorbance of the surrounding solution after 30 minutes (simulated)</caption><thead><tr><th scope=\"col\">Temperature / °C</th><th scope=\"col\">Absorbance</th></tr></thead><tbody><tr><th scope=\"row\">20</th><td>0.10</td></tr><tr><th scope=\"row\">40</th><td>0.14</td></tr><tr><th scope=\"row\">50</th><td>0.35</td></tr><tr><th scope=\"row\">60</th><td>0.80</td></tr><tr><th scope=\"row\">70</th><td>0.95</td></tr></tbody></table></div><p>Each temperature was tested once.</p>",
      "prompt": "A student concludes: “Beetroot cell membranes are completely destroyed above 50 °C.” Evaluate this conclusion.",
      "kind": "written",
      "hints": [
        "Does absorbance keep rising? How many repeats?"
      ],
      "criteria": "<p>Review points:</p><ul><li>The rise in absorbance is consistent with more pigment leakage and increased permeability.</li><li>Absorbance alone does not establish that membranes were completely destroyed or identify an exact threshold.</li><li>Each temperature was tested once, so repeatability cannot be assessed.</li></ul>",
      "model": "Absorbance rises, consistent with more pigment leaking out. The reading does not establish complete membrane destruction or an exact threshold. Each temperature was tested once, so repeatability cannot be assessed.",
      "next": null
    }
  }
};
