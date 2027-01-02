/* Copied AQA lung lesson and Challenge, adapted for OCR Biology A. */
window.OcrLungsCopy = {
  "concept": {
    "id": "lungs",
    "title": "The human gas exchange system",
    "spec": "OCR H420 3.1.1(c,h)",
    "needs": [],
    "key": [
      "Air passes down the <b>trachea</b>, into two <b>bronchi</b>, then into narrower <b>bronchioles</b>, and finally into millions of <b>alveoli</b>.",
      "The <b>alveolar epithelium</b> is made of thin, flattened cells, one cell thick. Each alveolus is surrounded by a network of capillaries whose <b>endothelium</b> is also one cell thick.",
      "Oxygen diffuses from the alveolar air across the alveolar epithelium and the capillary endothelium into the blood.",
      "Millions of alveoli give a very large surface area. <b>Ventilation</b> and <b>blood flow</b> maintain a steep concentration gradient."
    ],
    "gate": "The alveolus is the textbook example of an efficient exchange surface: area, distance, gradient.",
    "st": 1,
    "qs": []
  },
  "challenge": {
    "teaching": "<p>Air passes down the trachea, into two bronchi, then bronchioles, and into millions of alveoli. The alveolar epithelium is one cell thick, with flattened cells, and is surrounded by capillaries whose endothelium is also one cell thick. Oxygen diffuses from alveolar air across the epithelium and endothelium into the blood. Millions of alveoli give a very large surface area; ventilation and blood flow maintain a steep concentration gradient.</p>",
    "tasks": {
      "lu-route": {
        "route": "challenge",
        "teaching": "<p>A bronchus is a main airway leading into a lung. Bronchioles are smaller airways that branch within the lung.</p>",
        "title": "Route of air",
        "intro": "<figure class=\"osm-figure lesson-challenge-figure lesson-challenge-photo\" style=\"margin:1rem 0;width:100%;max-width:24rem\"><img src=\"/assets/micrographs/wellcome-lung-alveoli-sem.webp\" width=\"640\" height=\"474\" alt=\"Coloured scanning electron micrograph of lung tissue, showing many small air sacs with very thin walls.\" loading=\"lazy\" style=\"display:block;width:100%;height:auto;border-radius:6px\"><figcaption style=\"font-size:.8rem\">David Gregory and Debbie Marshall, Wellcome Collection. CC BY 4.0.</figcaption></figure><p>The micrograph shows alveoli in a human lung. Air is breathed in through the mouth.</p>",
        "prompt": "Which is the correct order?",
        "kind": "choice",
        "choices": [
          [
            "right",
            "Trachea → bronchus → bronchiole → alveolus"
          ],
          [
            "w1",
            "Bronchus → trachea → bronchiole → alveolus"
          ],
          [
            "w2",
            "Trachea → bronchiole → bronchus → alveolus"
          ],
          [
            "w3",
            "Alveolus → bronchiole → bronchus → trachea"
          ]
        ],
        "answer": "right",
        "hints": [
          "The tubes get narrower."
        ],
        "correct": "Trachea, then two bronchi, then narrower bronchioles, then alveoli.",
        "retry": "The bronchi branch from the trachea.",
        "model": "Trachea → bronchus → bronchiole → alveolus.",
        "next": "lu-cells"
      },
      "lu-cells": {
        "route": "challenge",
        "teaching": "<p>Epithelium lines body surfaces and cavities. Endothelium is the name for the lining of blood vessels.</p>",
        "title": "How many cells to cross?",
        "intro": "<p>An oxygen molecule diffuses from alveolar air into a red blood cell.</p>",
        "prompt": "Which layers of cells does it cross?",
        "kind": "choice",
        "choices": [
          [
            "two",
            "The alveolar epithelium and the capillary endothelium"
          ],
          [
            "one",
            "Only the capillary endothelium"
          ],
          [
            "muscle",
            "A layer of smooth muscle and cartilage"
          ],
          [
            "four",
            "Four layers of epithelial cells"
          ]
        ],
        "answer": "two",
        "hints": [
          "Both layers are one cell thick."
        ],
        "correct": "It crosses the alveolar epithelium and the capillary endothelium, each one cell thick.",
        "retry": "Alveoli and capillaries each have a wall one cell thick.",
        "model": "Alveolar epithelium and capillary endothelium.",
        "next": "lu-distance"
      },
      "lu-distance": {
        "route": "challenge",
        "teaching": "<p>When a substance crosses several layers, each layer contributes to the distance travelled. Check that measurements use the same unit.</p>",
        "title": "Diffusion distance",
        "intro": "<figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 240\" role=\"img\" aria-labelledby=\"lu-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"lu-fig-t\">Section through the wall between an alveolus and a capillary. From left to right: alveolar air, the alveolar epithelium (0.2 µm thick), a very thin gap, the capillary endothelium (0.3 µm thick), then plasma with a red blood cell.</title><rect x=\"10\" y=\"64\" width=\"90\" height=\"104\" fill=\"#eaf1fa\"/><rect x=\"100\" y=\"64\" width=\"20\" height=\"104\" fill=\"#f2d8bd\" stroke=\"#e0b07c\"/><rect x=\"146\" y=\"64\" width=\"30\" height=\"104\" fill=\"#f4cdc8\" stroke=\"#d98f86\"/><rect x=\"176\" y=\"64\" width=\"114\" height=\"104\" fill=\"#fbe9e7\"/><ellipse cx=\"236\" cy=\"132\" rx=\"24\" ry=\"28\" fill=\"#e88f88\"/><text x=\"55\" y=\"112\" font-size=\"14\" fill=\"#000\" text-anchor=\"middle\">alveolar</text><text x=\"55\" y=\"128\" font-size=\"14\" fill=\"#000\" text-anchor=\"middle\">air</text><text x=\"236\" y=\"84\" font-size=\"14\" fill=\"#000\" text-anchor=\"middle\">plasma</text><path d=\"M110 64L110 30\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"134\" y=\"22\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">alveolar epithelium</text><path d=\"M161 64L161 52\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"150\" y=\"44\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">capillary endothelium</text><path d=\"M100 180V188M120 180V188M100 184H120\" stroke=\"#000\" stroke-width=\"1.1\"/><path d=\"M146 180V188M176 180V188M146 184H176\" stroke=\"#000\" stroke-width=\"1.1\"/><path d=\"M110 184V198M161 184V216\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"110\" y=\"214\" font-size=\"14\" fill=\"#000\" text-anchor=\"middle\">0.2 µm</text><text x=\"161\" y=\"232\" font-size=\"14\" fill=\"#000\" text-anchor=\"middle\">0.3 µm</text><path d=\"M246 155L262 190\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"296\" y=\"206\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">red blood cell</text></svg></div><figcaption>Not to scale.</figcaption></figure><p>An oxygen molecule diffuses from the alveolar air into the plasma.</p>",
        "prompt": "Use the diagram to find the total thickness of the two cell layers it crosses, in µm.",
        "kind": "number",
        "answer": 0.5,
        "tolerance": 0.001,
        "unitLabel": "µm",
        "hints": [
          "Add the two."
        ],
        "correct": "0.2 + 0.3 = 0.5 µm.",
        "retry": "Add the thickness of both layers.",
        "model": "0.5 µm.",
        "next": "lu-area"
      },
      "lu-area": {
        "route": "challenge",
        "teaching": "<p>Area is measured in square units. A square metre contains 1,000,000 square millimetres.</p>",
        "title": "Total surface area",
        "intro": "<p>An adult lung has about 480 million alveoli. Each has a surface area of about 0.15 mm².</p>",
        "prompt": "Calculate the total surface area of the alveoli, in m². (1 m² = 1,000,000 mm²)",
        "kind": "number",
        "answer": 72,
        "tolerance": 0.05,
        "unitLabel": "m²",
        "hints": [
          "Number of alveoli × area of one, then change the unit to m²."
        ],
        "correct": "480,000,000 × 0.15 = 72,000,000 mm² = 72 m².",
        "retry": "Multiply first, then convert mm² to m².",
        "model": "72 m².",
        "next": "lu-gradient"
      },
      "lu-gradient": {
        "route": "challenge",
        "teaching": "<p>A concentration gradient is a difference in concentration between two places. Net diffusion moves particles from higher to lower concentration.</p>",
        "title": "Maintaining the gradient",
        "intro": "<p>The concentration of oxygen in the alveoli stays higher than in the blood arriving at the lungs.</p>",
        "prompt": "Explain how a steep oxygen concentration gradient is maintained. (2 marks)",
        "kind": "written",
        "hints": [
          "One process brings air; the other removes blood."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Ventilation brings fresh air with a high oxygen concentration into the alveoli.</li><li>Blood flow carries oxygenated blood away and brings deoxygenated blood, keeping the blood oxygen concentration low.</li></ul>",
        "model": "Breathing (ventilation) keeps replacing alveolar air with fresh air rich in oxygen, while blood flow carries oxygenated blood away and brings in blood low in oxygen, so the gradient stays steep.",
        "next": "lu-fluid"
      },
      "lu-fluid": {
        "route": "challenge",
        "teaching": "<p>The rate of diffusion depends on the available surface area and the distance substances cross. Changes to an exchange surface can affect both factors.</p>",
        "title": "Fluid in the alveoli",
        "intro": "<p>In pneumonia, the alveoli partly fill with fluid.</p>",
        "prompt": "Which effect would this have?",
        "kind": "choice",
        "choices": [
          [
            "less",
            "Longer diffusion distance and less surface area in contact with air, so less oxygen enters the blood"
          ],
          [
            "more",
            "More oxygen enters the blood"
          ],
          [
            "co2",
            "Only carbon dioxide exchange is affected"
          ],
          [
            "none",
            "No effect, because fluid contains oxygen"
          ]
        ],
        "answer": "less",
        "hints": [
          "Gas must diffuse through the fluid."
        ],
        "correct": "Fluid increases the diffusion distance and reduces the surface area exposed to air, so less oxygen diffuses into the blood.",
        "retry": "Think about distance and area.",
        "model": "Less oxygen enters the blood.",
        "next": "lu-evaluate"
      },
      "lu-evaluate": {
        "route": "challenge",
        "teaching": "<p>To evaluate a claim, decide which parts the evidence supports and which it does not. Link each relevant biological feature to its effect on exchange.</p>",
        "title": "Evaluate the claim",
        "intro": "<p>A student says: “The lungs are efficient because they are big organs.”</p>",
        "prompt": "Evaluate this statement. (3 marks)",
        "kind": "written",
        "hints": [
          "What actually makes exchange efficient?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Efficiency comes from the very large surface area of millions of alveoli, not the size of the organ itself.</li><li>A short diffusion distance: epithelium and endothelium are each one cell thick.</li><li>A steep gradient maintained by ventilation and blood flow.</li></ul><p>Any three.</p>",
        "model": "The size of the organ is not what matters. The lungs are efficient because millions of alveoli give a huge surface area, the alveolar epithelium and capillary endothelium are each one cell thick, giving a short diffusion distance, and ventilation and blood flow keep the gradient steep.",
        "next": null
      }
    },
    "ids": [
      "lu-route",
      "lu-cells",
      "lu-distance",
      "lu-area",
      "lu-gradient",
      "lu-fluid",
      "lu-evaluate"
    ],
    "previousTask": {
      "lu-cells": "lu-route",
      "lu-distance": "lu-cells",
      "lu-area": "lu-distance",
      "lu-gradient": "lu-area",
      "lu-fluid": "lu-gradient",
      "lu-evaluate": "lu-fluid"
    }
  }
};
