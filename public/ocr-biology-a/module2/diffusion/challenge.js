/* OCR Biology A: unmerged working copy; review remains in progress. */
window.OcrCellChallenge = {
  "teaching": "<p>Simple diffusion is the net movement of particles from a higher to a lower concentration without transport proteins. Small, non-polar molecules such as O₂ and CO₂ can cross this way. Facilitated diffusion uses channel proteins or carrier proteins. Both are passive and do not directly require ATP. Rates depend on conditions including surface area and concentration difference; carrier-mediated rates can be limited by carrier number.</p>",
  "tasks": {
    "di-oxygen": {
      "teaching": "<ul><li>The phospholipid bilayer has a hydrophobic interior.</li><li>Molecule size, polarity and charge affect how readily a substance crosses it.</li></ul>",
      "route": "challenge",
      "title": "Which route?",
      "intro": "<p>Oxygen moves from the blood into a muscle cell. Glucose also enters the cell.</p>",
      "prompt": "Which statement is correct?",
      "kind": "choice",
      "choices": [
        [
          "right",
          "Oxygen diffuses through the bilayer; glucose crosses readily using carrier proteins"
        ],
        [
          "both",
          "Both diffuse directly through the bilayer"
        ],
        [
          "swap",
          "Oxygen needs carrier proteins; glucose diffuses through the bilayer"
        ],
        [
          "atp",
          "Both need ATP"
        ]
      ],
      "answer": "right",
      "hints": [
        "Oxygen is small and non-polar; glucose is larger and polar."
      ],
      "correct": "Small, non-polar O₂ crosses the bilayer by simple diffusion; glucose crosses readily using carrier proteins (facilitated diffusion).",
      "retry": "Glucose is large and polar, so it crosses the bilayer very slowly without a transport protein.",
      "model": "Oxygen: simple diffusion; glucose: facilitated diffusion.",
      "next": "di-passive"
    },
    "di-passive": {
      "teaching": "<ul><li>ATP can supply energy for processes in a cell.</li><li>Compare the direction of particle movement with the concentration gradient and use the stated assumptions about the membrane.</li></ul>",
      "route": "challenge",
      "title": "Passive or active?",
      "intro": "<p>A cell is treated with a respiratory inhibitor, reducing ATP production. Glucose still enters by facilitated diffusion. Assume that the concentration gradient and membrane remain unchanged.</p>",
      "prompt": "Why does facilitated diffusion continue?",
      "kind": "choice",
      "choices": [
        [
          "passive",
          "It is passive: it does not directly use ATP"
        ],
        [
          "store",
          "The cell has stored ATP for diffusion"
        ],
        [
          "cyan",
          "The inhibitor speeds up carrier proteins"
        ],
        [
          "active",
          "It uses ATP from outside the cell"
        ]
      ],
      "answer": "passive",
      "hints": [
        "Does facilitated diffusion need energy from ATP?"
      ],
      "correct": "Facilitated diffusion is passive: molecules move down their concentration gradient without directly using ATP.",
      "retry": "Both simple and facilitated diffusion are passive.",
      "model": "It is passive.",
      "next": "di-read"
    },
    "di-read": {
      "teaching": "<ul><li>A change is found by subtracting the starting value from the later value.</li><li>For example, a rise from 15 to 23 is an increase of eight units.</li></ul>",
      "route": "challenge",
      "title": "Read the table",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Glucose uptake by red blood cells\"><table><caption>Rate of glucose uptake (simulated)</caption><thead><tr><th scope=\"col\">External glucose / mmol dm⁻³</th><th scope=\"col\">Rate / arbitrary units</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>10</td></tr><tr><th scope=\"row\">2</th><td>20</td></tr><tr><th scope=\"row\">5</th><td>40</td></tr><tr><th scope=\"row\">10</th><td>48</td></tr><tr><th scope=\"row\">20</th><td>50</td></tr></tbody></table></div>",
      "prompt": "By how much does the rate increase when external glucose rises from 1 to 2 mmol dm⁻³?",
      "kind": "number",
      "answer": 10,
      "tolerance": 0,
      "unitLabel": "arbitrary units",
      "hints": [
        "20 − 10."
      ],
      "correct": "20 − 10 = 10 units: the rate doubles as concentration doubles.",
      "retry": "Subtract the two rates.",
      "model": "10.",
      "next": "di-level"
    },
    "di-level": {
      "teaching": "<ul><li>A membrane has a finite number of transport proteins available.</li><li>Carrier proteins bind particular substances and change shape during transport.</li></ul>",
      "route": "challenge",
      "title": "Why does it level off?",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Glucose uptake by red blood cells\"><table><caption>Rate of glucose uptake (simulated)</caption><thead><tr><th scope=\"col\">External glucose / mmol dm⁻³</th><th scope=\"col\">Rate / arbitrary units</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>10</td></tr><tr><th scope=\"row\">2</th><td>20</td></tr><tr><th scope=\"row\">5</th><td>40</td></tr><tr><th scope=\"row\">10</th><td>48</td></tr><tr><th scope=\"row\">20</th><td>50</td></tr></tbody></table></div>",
      "prompt": "Assuming carrier saturation causes the pattern, explain why glucose uptake approaches a maximum as external concentration increases. (2 marks)",
      "kind": "written",
      "hints": [
        "What limits facilitated diffusion when glucose is plentiful?"
      ],
      "criteria": "<p>Suggested points:</p><ul><li>Glucose enters by facilitated diffusion through carrier proteins.</li><li>As the carriers become saturated, the number of carriers limits the rate.</li></ul>",
      "model": "Glucose enters through carrier proteins. As the carriers become saturated, their number limits the rate, so raising the concentration further has less effect.",
      "next": "di-cf"
    },
    "di-cf": {
      "teaching": "<ul><li>A phospholipid has a hydrophilic head and hydrophobic fatty-acid tails.</li><li>In a bilayer, the tails form the interior. Consider how a charged particle interacts with that region.</li></ul>",
      "route": "challenge",
      "title": "A faulty channel",
      "intro": "<p>In cystic fibrosis, a faulty CFTR channel reduces chloride transport across cells lining the lungs.</p>",
      "prompt": "Why do chloride ions cross the bilayer so slowly without a transport protein?",
      "kind": "choice",
      "choices": [
        [
          "charged",
          "Ions are charged, so they do not cross the hydrophobic core readily"
        ],
        [
          "big",
          "Chloride ions are larger than proteins"
        ],
        [
          "atp",
          "Diffusion of ions needs ATP"
        ],
        [
          "grad",
          "Ions only move against their concentration gradient"
        ]
      ],
      "answer": "charged",
      "hints": [
        "What is the middle of the bilayer like?"
      ],
      "correct": "The hydrophobic fatty acid tails impede charged ions, so ions cross readily using specific channel or carrier proteins.",
      "retry": "Think about the hydrophobic tails.",
      "model": "Ions are charged and do not cross the hydrophobic core readily.",
      "next": "di-sa"
    },
    "di-sa": {
      "teaching": "<ul><li>Diffusion rate is the amount moving per unit time.</li><li>Compare how the shape of an object changes its available exchange surface relative to its volume.</li></ul>",
      "route": "challenge",
      "title": "Surface area",
      "intro": "<p>Red blood cells are biconcave discs. A disc-shaped cell has a larger surface area than a sphere of the same volume.</p>",
      "prompt": "Explain how the biconcave shape increases the rate of oxygen diffusion into a red blood cell. (2 marks)",
      "kind": "written",
      "hints": [
        "Which factor in the key points does shape change?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>Larger surface area (for the same volume).</li><li>So more oxygen molecules can diffuse across the membrane per second / shorter distance to the centre.</li></ul>",
      "model": "The biconcave shape gives a larger surface area for its volume, so more oxygen can diffuse in per second; it also shortens the distance to the centre of the cell.",
      "next": "di-evaluate"
    },
    "di-evaluate": {
      "teaching": "<ul><li>In a proportional relationship, multiplying one variable by a factor multiplies the other by the same factor.</li><li>For example, 2 to 4 and 5 to 10 both double. Compare ratios across the whole data range.</li></ul>",
      "route": "challenge",
      "title": "Evaluate the claim",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Glucose uptake by red blood cells\"><table><caption>Rate of glucose uptake (simulated)</caption><thead><tr><th scope=\"col\">External glucose / mmol dm⁻³</th><th scope=\"col\">Rate / arbitrary units</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>10</td></tr><tr><th scope=\"row\">2</th><td>20</td></tr><tr><th scope=\"row\">5</th><td>40</td></tr><tr><th scope=\"row\">10</th><td>48</td></tr><tr><th scope=\"row\">20</th><td>50</td></tr></tbody></table></div><p>Each value is a single reading from one sample of blood.</p>",
      "prompt": "A student concludes: “The rate of glucose uptake is always proportional to glucose concentration.” Evaluate this conclusion. (3 marks)",
      "kind": "written",
      "hints": [
        "Is it proportional across the whole range?"
      ],
      "criteria": "<p>Possible points:</p><ul><li>The first two data points are consistent with proportionality: doubling concentration from 1 to 2 doubles the rate from 10 to 20.</li><li>The data do not support proportionality across the whole range: the rate increases only from 48 to 50 when concentration rises from 10 to 20.</li><li>Each value is a single reading, so repeat measurements would help identify variation or an anomalous reading and allow a mean to be calculated.</li></ul><p>Any three.</p>",
      "model": "The first two results are consistent with proportionality, but the rate rises only from 48 to 50 units when concentration rises from 10 to 20 mmol dm⁻³, so the whole range is not proportional. Carrier saturation could explain the levelling off. Repeat readings would help assess variation and identify anomalous results.",
      "next": "sa-time"
    },
    "sa-time": {
      "teaching": "<ul><li>A multiplicative comparison asks how many times one value is another.</li><li>For example, the sequence 3, 6, 12 doubles at each step.</li></ul>",
      "route": "challenge",
      "title": "Agar cubes in acid",
      "intro": "<p>Agar cubes containing an indicator were placed in acid. The time for the colour to change all the way through was recorded (simulated).</p><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Time for colour change in agar cubes\"><table><caption>Time for the whole cube to change colour</caption><thead><tr><th scope=\"col\">Side / cm</th><th scope=\"col\">Time / s</th></tr></thead><tbody><tr><th scope=\"row\">0.5</th><td>35</td></tr><tr><th scope=\"row\">1</th><td>140</td></tr><tr><th scope=\"row\">2</th><td>560</td></tr></tbody></table></div>",
      "prompt": "Which statement best describes the pattern?",
      "kind": "choice",
      "choices": [
        [
          "four",
          "Doubling the side length makes the time about four times longer"
        ],
        [
          "two",
          "Doubling the side length doubles the time"
        ],
        [
          "same",
          "The time does not depend on size"
        ],
        [
          "less",
          "Larger cubes change colour faster"
        ]
      ],
      "answer": "four",
      "hints": [
        "Compare 35, 140 and 560."
      ],
      "correct": "The simulated times are 35, 140 and 560 s: each doubling of side length multiplies the time by four in these data. Larger cubes have a longer distance to the centre; these data alone do not establish a universal fourfold rule.",
      "retry": "Divide each time by the one before.",
      "model": "About four times longer for each doubling.",
      "next": "sa-evaluate"
    },
    "sa-evaluate": {
      "teaching": "<ul><li>A model represents selected features of a more complex system; it is not the system itself.</li><li>For example, a map can show distance well while leaving out traffic. Consider both the useful comparison and the omitted features.</li></ul>",
      "route": "challenge",
      "title": "Evaluate the model",
      "intro": "<p>A student uses agar cubes to model how diffusion into animals changes with size.</p>",
      "prompt": "Evaluate agar cubes as a model of oxygen supply to a large animal. (3 marks)",
      "kind": "written",
      "hints": [
        "What does the model show well, and what does it leave out?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>For: it shows that larger cubes have smaller SA:V and longer distances to the centre / a longer time for the colour change to reach the centre.</li><li>Against: animals are not cubes / have specialised exchange surfaces.</li><li>Against: animals have mass transport (blood) and use oxygen in respiration, which the agar does not.</li></ul><p>Any three.</p>",
      "model": "The cubes show well that as size increases, surface area to volume ratio falls and the centre takes longer to reach. But animals are not simple cubes, they have specialised exchange surfaces, they use oxygen in respiration, and blood carries oxygen around the body, so the model leaves out key features.",
      "next": null
    }
  },
  "first": "di-oxygen"
};
