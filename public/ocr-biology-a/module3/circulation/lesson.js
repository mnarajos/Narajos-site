/* Copied AQA circulation lesson and Challenge, adapted for OCR Biology A. */
window.OcrCirculationCopy = {
  "concept": {
    "id": "circulation",
    "title": "The mammalian circulatory system",
    "spec": "OCR H420 3.1.2(a,b)",
    "needs": [],
    "key": [
      "Mammals have a <b>closed, double circulatory system</b>: blood passes through the heart twice in each complete circuit – once to the lungs (pulmonary circulation) and once to the rest of the body (systemic circulation).",
      "Blood is returned to the heart after the lungs, so it can be pumped to the body at a high pressure. The <b>septum</b> separates the ventricles. If there is an opening between them, blood can flow from the higher-pressure ventricle to the lower-pressure one.",
      "Blood vessels to know: <b>vena cava</b> and <b>aorta</b> (body), <b>pulmonary artery</b> and <b>pulmonary vein</b> (lungs), <b>renal artery</b> and <b>renal vein</b> (kidneys).",
      "The <b>coronary arteries</b> supply the heart muscle with oxygenated blood. A blockage can cause a myocardial infarction (heart attack)."
    ],
    "gate": "Arteries carry blood away from the heart; veins carry it back. Oxygenated or not depends on the circuit.",
    "st": 1,
    "qs": []
  },
  "challenge": {
    "teaching": "<p>Mammals have a closed, double circulation: blood passes through the heart twice per circuit, once to the lungs (pulmonary) and once to the body (systemic). Returning blood to the heart after the lungs allows it to be pumped to the body at high pressure. The septum separates the ventricles. Know the vena cava, aorta, pulmonary artery and vein, and renal artery and vein. Coronary arteries supply heart muscle; a blockage can cause a myocardial infarction.</p>",
    "tasks": {
      "ci-vessel": {
        "route": "challenge",
        "teaching": "<p>Blood vessels are named for the organs or regions they supply. Some carry blood away from the heart and others return it.</p>",
        "title": "Name the vessel",
        "intro": "<p>Blood leaves the right ventricle to go to the lungs.</p>",
        "prompt": "Which vessel carries it?",
        "kind": "choice",
        "choices": [
          [
            "pa",
            "Pulmonary artery"
          ],
          [
            "pv",
            "Pulmonary vein"
          ],
          [
            "ao",
            "Aorta"
          ],
          [
            "vc",
            "Vena cava"
          ]
        ],
        "answer": "pa",
        "hints": [
          "Arteries carry blood away from the heart."
        ],
        "correct": "The pulmonary artery carries deoxygenated blood from the right ventricle to the lungs.",
        "retry": "The pulmonary vein returns blood to the heart.",
        "model": "Pulmonary artery.",
        "next": "ci-route"
      },
      "ci-route": {
        "route": "challenge",
        "teaching": "<p>Mammals have pulmonary and systemic circulations. The kidney receives blood through its own named artery.</p>",
        "title": "Route of a red blood cell",
        "intro": "<p>A red blood cell starts in the vena cava.</p>",
        "prompt": "Which route takes it to the kidney?",
        "kind": "choice",
        "choices": [
          [
            "right",
            "Right side of heart → pulmonary artery → lungs → pulmonary vein → left side → aorta → renal artery"
          ],
          [
            "w1",
            "Right side of heart → aorta → renal artery"
          ],
          [
            "w2",
            "Left side of heart → pulmonary artery → renal vein"
          ],
          [
            "w3",
            "Pulmonary vein → lungs → aorta → renal vein"
          ]
        ],
        "answer": "right",
        "hints": [
          "In a double circulation, blood goes to the lungs before the body."
        ],
        "correct": "Blood goes through the right side to the lungs, back to the left side, then out of the aorta to the renal artery.",
        "retry": "The renal artery carries blood to the kidney.",
        "model": "Through the lungs, then aorta → renal artery.",
        "next": "ci-count"
      },
      "ci-count": {
        "route": "challenge",
        "teaching": "<p>A complete circuit starts and ends at the same place. Count each separate passage through the heart on the route.</p>",
        "title": "Passes through the heart",
        "intro": "<p>A red blood cell travels from the kidney back to the kidney once.</p>",
        "prompt": "How many times does it pass through the heart?",
        "kind": "number",
        "answer": 2,
        "tolerance": 0,
        "unitLabel": "times",
        "hints": [
          "Double circulation."
        ],
        "correct": "Twice: once for the pulmonary circuit and once for the systemic circuit.",
        "retry": "It goes to the lungs and back before reaching the body.",
        "model": "2.",
        "next": "ci-why"
      },
      "ci-why": {
        "route": "challenge",
        "teaching": "<p>Pressure differences drive blood through a circulation. Capillaries connect the arterial and venous sides.</p>",
        "title": "Why a double circulation?",
        "intro": "<p>Fish have a single circulation: blood goes from the heart to the gills, then straight on to the body.</p>",
        "prompt": "Explain the advantage of a double circulation for a mammal. (2 marks)",
        "kind": "written",
        "hints": [
          "What happens to pressure in the lung capillaries?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Blood loses pressure passing through the lung capillaries.</li><li>Returning to the heart lets it be pumped to the body at high pressure, so oxygen is delivered quickly to tissues with a high metabolic rate.</li></ul>",
        "model": "Blood loses pressure going through the lung capillaries. In a double circulation it returns to the heart to be pumped again, so it reaches the body at high pressure and delivers oxygen quickly, which mammals need for their high metabolic rate.",
        "next": "ci-hole"
      },
      "ci-hole": {
        "route": "challenge",
        "teaching": "<p>Flow can occur when two regions are connected. Its direction depends on the pressure difference between them.</p>",
        "title": "A hole in the septum",
        "intro": "<p>A baby has a hole between the left and right ventricles. Pressure in the left ventricle is higher.</p>",
        "prompt": "Which way will blood flow through the hole?",
        "kind": "choice",
        "choices": [
          [
            "ltor",
            "From the left ventricle to the right ventricle"
          ],
          [
            "rtol",
            "From the right ventricle to the left ventricle"
          ],
          [
            "none",
            "No blood flows"
          ],
          [
            "both",
            "Equally in both directions"
          ]
        ],
        "answer": "ltor",
        "hints": [
          "Blood flows from higher to lower pressure."
        ],
        "correct": "Blood flows from the higher-pressure left ventricle to the right ventricle.",
        "retry": "Which side has the higher pressure?",
        "model": "Left to right.",
        "next": "ci-coronary"
      },
      "ci-coronary": {
        "route": "challenge",
        "teaching": "<p>Cardiac muscle requires ATP to contract. Aerobic respiration releases energy for ATP production when oxygen is available.</p>",
        "title": "Coronary arteries",
        "intro": "<p>A blood clot blocks a branch of a coronary artery.</p>",
        "prompt": "Explain why this can cause a myocardial infarction. (2 marks)",
        "kind": "written",
        "hints": [
          "What do coronary arteries supply?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Coronary arteries supply heart muscle with oxygenated blood.</li><li>A blockage reduces oxygen supply, so aerobic respiration falls and affected muscle cells can die.</li></ul>",
        "model": "Coronary arteries supply heart muscle with oxygenated blood. A blockage reduces oxygen delivery, so aerobic respiration falls. Affected muscle cells can die: a myocardial infarction.",
        "next": "ci-evaluate"
      },
      "ci-evaluate": {
        "route": "challenge",
        "teaching": "<p>Evaluate a broad claim against the data for each category. Identify whether any relevant categories were not measured.</p>",
        "title": "Evaluate the claim",
        "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Blood flow to organs\"><table><caption>Blood flow / cm³ per minute (simulated)</caption><thead><tr><th scope=\"col\">Organ</th><th scope=\"col\">Rest</th><th scope=\"col\">Exercise</th></tr></thead><tbody><tr><th scope=\"row\">Muscles</th><td>1,000</td><td>12,500</td></tr><tr><th scope=\"row\">Kidneys</th><td>1,100</td><td>600</td></tr><tr><th scope=\"row\">Brain</th><td>750</td><td>750</td></tr></tbody></table></div>",
        "prompt": "A student concludes: “During exercise, the heart pumps less blood to every organ except the muscles.” Evaluate this conclusion. (3 marks)",
        "kind": "written",
        "hints": [
          "Check each organ."
        ],
        "criteria": "<p>Mark points:</p><ul><li>For: kidney blood flow falls (1,100 to 600).</li><li>Against: brain blood flow stays the same (750), so not every other organ gets less.</li><li>Only three organs shown / simulated / one person, so “every organ” cannot be supported.</li></ul><p>Any three.</p>",
        "model": "Kidney blood flow does fall, from 1,100 to 600 cm³ per minute. But brain blood flow stays at 750, so not every other organ gets less, and only three organs are shown. The conclusion is not supported.",
        "next": null
      }
    },
    "ids": [
      "ci-vessel",
      "ci-route",
      "ci-count",
      "ci-why",
      "ci-hole",
      "ci-coronary",
      "ci-evaluate"
    ],
    "previousTask": {
      "ci-route": "ci-vessel",
      "ci-count": "ci-route",
      "ci-why": "ci-count",
      "ci-hole": "ci-why",
      "ci-coronary": "ci-hole",
      "ci-evaluate": "ci-coronary"
    }
  }
};
