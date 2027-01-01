/* Copied AQA lesson and activities, adapted for OCR Biology A. */
window.OcrVentilationCopy = {
  "concept": {
    "id": "ventilation",
    "title": "Ventilation and spirometer traces",
    "spec": "OCR H420 3.1.1(d–e)",
    "needs": [],
    "key": [
      "<b>Inspiration</b>: the <b>external intercostal muscles</b> contract and the internal intercostal muscles relax, so the ribcage moves up and out. The <b>diaphragm</b> contracts and flattens.",
      "The volume of the thorax increases, so the pressure in the lungs falls below atmospheric pressure. Air moves into the lungs.",
      "<b>Expiration</b> at rest is mainly passive: the external intercostal muscles and the diaphragm relax, and the lungs recoil elastically. The volume of the thorax decreases, so the pressure rises above atmospheric pressure. Air moves out.",
      "In <b>forced expiration</b>, the <b>internal intercostal muscles</b> contract, pulling the ribcage down and in."
    ],
    "gate": "Air always moves from higher to lower pressure. Every step links muscles → volume → pressure → airflow.",
    "st": 2,
    "qs": []
  },
  "extraConcept": {
    "id": "lungdata",
    "title": "Spirometer data",
    "spec": "OCR H420 3.1.1(d–e)",
    "needs": [],
    "key": [
      "<b>Tidal volume</b> is the volume of air breathed in or out in each breath at rest. <b>Breathing rate</b> is the number of breaths per minute.",
      "<b>Ventilation rate</b> is the volume of air moved per minute.<br>\nVentilation rate = tidal volume × breathing rate (dm³ min⁻¹).",
      "A spirometer records lung volume against time.",
      "Lung diseases reduce gas exchange: <b>fibrosis</b> thickens the alveolar walls (longer diffusion distance); <b>emphysema</b> breaks down alveolar walls (smaller surface area, less elastic recoil); <b>asthma</b> narrows the bronchioles (less airflow).",
      "You need to interpret data on risk factors and lung disease. A <b>correlation</b> is not the same as a <b>causal</b> relationship."
    ],
    "gate": "Data on disease always comes back to area, distance, or gradient – and to correlation versus causation.",
    "st": 4,
    "qs": []
  },
  "challenge": {
    "teaching": "<p>Inspiration: external intercostal muscles contract and internal intercostal muscles relax, moving the ribcage up and out; the diaphragm contracts and flattens. Thorax volume increases, pressure falls below atmospheric pressure and air moves in. Expiration at rest is mainly passive: the external intercostals and diaphragm relax and the lungs recoil; volume decreases, pressure rises above atmospheric and air moves out. In forced expiration, internal intercostal muscles contract.</p><p>Vital capacity is the maximum volume exhaled after a maximal inspiration. A spirometer can record volume against time.</p>",
    "tasks": {
      "ve-diaphragm": {
        "route": "challenge",
        "teaching": "<p>Muscle contraction changes a muscle’s shape. The diaphragm is a sheet of muscle below the lungs.</p>",
        "title": "Breathing in",
        "intro": "<p>A person breathes in at rest.</p>",
        "prompt": "What happens to the diaphragm?",
        "kind": "choice",
        "choices": [
          [
            "flat",
            "It contracts and flattens"
          ],
          [
            "relax",
            "It relaxes and domes upwards"
          ],
          [
            "none",
            "It does not move"
          ],
          [
            "int",
            "It is pulled down by the internal intercostal muscles"
          ]
        ],
        "answer": "flat",
        "hints": [
          "Inspiration increases the volume of the thorax."
        ],
        "correct": "The diaphragm contracts and flattens, increasing the volume of the thorax.",
        "retry": "Relaxing makes it dome upwards, which happens in expiration.",
        "model": "It contracts and flattens.",
        "next": "ve-pressure"
      },
      "ve-pressure": {
        "route": "challenge",
        "teaching": "<p>Air moves in response to pressure differences. Pressure changes when the volume of a closed space changes.</p>",
        "title": "Pressure and air flow",
        "intro": "<p>During inspiration, the volume of the thorax increases.</p>",
        "prompt": "Why does air move into the lungs?",
        "kind": "choice",
        "choices": [
          [
            "lower",
            "Pressure in the lungs falls below atmospheric pressure"
          ],
          [
            "higher",
            "Pressure in the lungs rises above atmospheric pressure"
          ],
          [
            "suck",
            "The lungs suck air in using muscles in their walls"
          ],
          [
            "diff",
            "Oxygen diffuses in down a concentration gradient"
          ]
        ],
        "answer": "lower",
        "hints": [
          "Air moves from higher to lower pressure."
        ],
        "correct": "Increasing volume lowers the pressure inside the lungs below atmospheric pressure, so air flows in.",
        "retry": "The lungs have no muscle to pull air in.",
        "model": "Lung pressure falls below atmospheric.",
        "next": "ve-volume"
      },
      "ve-volume": {
        "route": "challenge",
        "teaching": "<p>A spirometer trace shows volume against time. Converting units changes the number used to describe a volume, not the volume itself.</p>",
        "title": "Read the spirometer trace",
        "intro": "<p>The graph shows a spirometer trace of a person breathing at rest.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"ve-spiro-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"ve-spiro-fig-t\">Spirometer trace of a person breathing at rest for 20 seconds. Lung volume rises and falls smoothly between 2.4 dm³ at the end of each breath out and 2.9 dm³ at the end of each breath in, with one breath every 5 seconds.</title><path d=\"M58 14V182\" stroke=\"#e3e7e6\"/><path d=\"M114.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M171 14V182\" stroke=\"#e3e7e6\"/><path d=\"M227.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M58 182H284\" stroke=\"#e3e7e6\"/><path d=\"M58 168H284\" stroke=\"#e3e7e6\"/><path d=\"M58 153.99999999999997H284\" stroke=\"#e3e7e6\"/><path d=\"M58 140.00000000000003H284\" stroke=\"#e3e7e6\"/><path d=\"M58 126.00000000000003H284\" stroke=\"#e3e7e6\"/><path d=\"M58 112H284\" stroke=\"#e3e7e6\"/><path d=\"M58 98H284\" stroke=\"#e3e7e6\"/><path d=\"M58 84H284\" stroke=\"#e3e7e6\"/><path d=\"M58 70.00000000000004H284\" stroke=\"#e3e7e6\"/><path d=\"M58 56.00000000000004H284\" stroke=\"#e3e7e6\"/><path d=\"M58 42H284\" stroke=\"#e3e7e6\"/><path d=\"M58 28H284\" stroke=\"#e3e7e6\"/><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"58\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"114.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">5</text><text x=\"171\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10</text><text x=\"227.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">15</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">20</text><text x=\"52\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">2.0</text><text x=\"52\" y=\"157.99999999999997\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">2.2</text><text x=\"52\" y=\"130.00000000000003\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">2.4</text><text x=\"52\" y=\"102\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">2.6</text><text x=\"52\" y=\"74.00000000000004\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">2.8</text><text x=\"52\" y=\"46\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">3.0</text><text x=\"52\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">3.2</text><path d=\"M58 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"171\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Time / s</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Lung volume / dm³</text><path d=\"M58.0 126.0L60.8 124.3L63.6 119.3L66.5 111.6L69.3 101.8L72.1 91.0L75.0 80.2L77.8 70.4L80.6 62.7L83.4 57.7L86.3 56.0L89.1 57.7L91.9 62.7L94.7 70.4L97.5 80.2L100.4 91.0L103.2 101.8L106.0 111.6L108.8 119.3L111.7 124.3L114.5 126.0L117.3 124.3L120.2 119.3L123.0 111.6L125.8 101.8L128.6 91.0L131.4 80.2L134.3 70.4L137.1 62.7L139.9 57.7L142.8 56.0L145.6 57.7L148.4 62.7L151.2 70.4L154.1 80.2L156.9 91.0L159.7 101.8L162.5 111.6L165.3 119.3L168.2 124.3L171.0 126.0L173.8 124.3L176.7 119.3L179.5 111.6L182.3 101.8L185.1 91.0L187.9 80.2L190.8 70.4L193.6 62.7L196.4 57.7L199.3 56.0L202.1 57.7L204.9 62.7L207.7 70.4L210.6 80.2L213.4 91.0L216.2 101.8L219.0 111.6L221.8 119.3L224.7 124.3L227.5 126.0L230.3 124.3L233.2 119.3L236.0 111.6L238.8 101.8L241.6 91.0L244.4 80.2L247.3 70.4L250.1 62.7L252.9 57.7L255.8 56.0L258.6 57.7L261.4 62.7L264.2 70.4L267.1 80.2L269.9 91.0L272.7 101.8L275.5 111.6L278.4 119.3L281.2 124.3L284.0 126.0\" stroke=\"#3b6fb6\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "Use the graph to find the volume of air breathed in with each breath, in cm³. (1 dm³ = 1,000 cm³)",
        "kind": "number",
        "answer": 500,
        "tolerance": 0,
        "unitLabel": "cm³",
        "hints": [
          "Read the highest and lowest volumes, subtract, then convert."
        ],
        "correct": "2.9 − 2.4 = 0.5 dm³ = 500 cm³.",
        "retry": "Subtract, then multiply by 1,000.",
        "model": "500 cm³.",
        "next": "ve-forced"
      },
      "ve-forced": {
        "route": "challenge",
        "teaching": "<p>Ribcage movement involves muscles between the ribs. Some breathing movements require active muscle contraction.</p>",
        "title": "Forced expiration",
        "intro": "<p>A person blows out a candle as hard as they can.</p>",
        "prompt": "Which muscles contract to force air out?",
        "kind": "choice",
        "choices": [
          [
            "int",
            "Internal intercostal muscles (and abdominal muscles)"
          ],
          [
            "ext",
            "External intercostal muscles"
          ],
          [
            "dia",
            "Only the diaphragm"
          ],
          [
            "none",
            "No muscles: forced expiration is passive"
          ]
        ],
        "answer": "int",
        "hints": [
          "Resting expiration is passive; forced expiration is not."
        ],
        "correct": "Internal intercostal muscles contract, pulling the ribcage down and in.",
        "retry": "External intercostals contract during inspiration.",
        "model": "Internal intercostal muscles.",
        "next": "ve-explain"
      },
      "ve-explain": {
        "route": "challenge",
        "teaching": "<p>The lungs are surrounded by the thorax. Air movement depends on the pressure difference between the lungs and the atmosphere.</p>",
        "title": "Explain inspiration",
        "intro": "<figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 258\" role=\"img\" aria-labelledby=\"ve-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"ve-fig-t\">Bell jar model of the thorax. A glass tube passes through a stopper in the top of a bell jar and branches into two balloons inside the jar. A rubber sheet closes the bottom of the jar and is being pulled down by a knob.</title><g transform=\"translate(-48 0) scale(0.88)\"><path d=\"M110 40H150V60Q200 70 205 110V230H55V110Q60 70 110 60Z\" fill=\"#eef5f8\" stroke=\"#7ea6b8\" stroke-width=\"3.4\"/><rect x=\"112\" y=\"32\" width=\"36\" height=\"14\" rx=\"3\" fill=\"#b9a27c\"/><path d=\"M127 8V100M133 8V100\" stroke=\"#8a8a8a\" stroke-width=\"2.4\"/><path d=\"M127 100L105 120M133 100L155 120\" stroke=\"#8a8a8a\" stroke-width=\"2.4\"/><ellipse cx=\"96\" cy=\"146\" rx=\"24\" ry=\"30\" fill=\"#f2b8a8\" stroke=\"#c96f63\" stroke-width=\"2.4\"/><ellipse cx=\"164\" cy=\"146\" rx=\"24\" ry=\"30\" fill=\"#f2b8a8\" stroke=\"#c96f63\" stroke-width=\"2.4\"/><path d=\"M55 230Q130 268 205 230\" fill=\"none\" stroke=\"#8c6d46\" stroke-width=\"4.6\"/><path d=\"M130 249V272\" stroke=\"#8c6d46\" stroke-width=\"3.4\"/><circle cx=\"130\" cy=\"276\" r=\"5.5\" fill=\"#8c6d46\"/></g><path d=\"M69.9 12.3L176 12.3\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"182\" y=\"17.3\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">glass tube</text><path d=\"M131.5 105.6L176 54.6\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"182\" y=\"59.6\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">bell jar</text><path d=\"M117.4 128.5L176 103.8\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"182\" y=\"108.8\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">balloon</text><path d=\"M119.2 216.5L176 216.5\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"182\" y=\"221.5\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">rubber sheet</text><path d=\"M70.8 242.9L176 242.9\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"182\" y=\"247.9\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">pulled down</text></svg></div></figure><p>In this model of the thorax, the balloons represent the lungs and the rubber sheet represents the diaphragm.</p>",
        "prompt": "Explain how pulling the rubber sheet down makes the balloons inflate, and link this to inspiration. (3 marks)",
        "kind": "written",
        "hints": [
          "Volume → pressure → air movement."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Pulling the sheet down increases the volume inside the jar (like the diaphragm contracting and flattening).</li><li>The pressure inside falls below atmospheric pressure.</li><li>Air moves in, inflating the balloons, as air enters the lungs.</li></ul>",
        "model": "Pulling the sheet down, like the diaphragm contracting, increases the volume inside the jar. The pressure falls below atmospheric pressure, so air moves into the balloons, just as air enters the lungs.",
        "next": "ve-model"
      },
      "ve-model": {
        "route": "challenge",
        "teaching": "<p>A model can simplify parts of a real system. Compare each part of the model with the structure it represents.</p>",
        "title": "Limits of the model",
        "intro": "<p>The bell jar model has a rigid glass wall.</p>",
        "prompt": "Which feature of real breathing does the model not show?",
        "kind": "choice",
        "choices": [
          [
            "ribs",
            "The ribcage moving up and out as intercostal muscles contract"
          ],
          [
            "pressure",
            "Air moving from higher to lower pressure"
          ],
          [
            "dia",
            "The diaphragm changing shape"
          ],
          [
            "lungs",
            "The lungs inflating"
          ]
        ],
        "answer": "ribs",
        "hints": [
          "Which part of the model cannot move?"
        ],
        "correct": "The rigid jar cannot move like the ribcage, so the role of the intercostal muscles is missing.",
        "retry": "The jar wall represents the ribcage.",
        "model": "Movement of the ribcage.",
        "next": "ve-evaluate"
      },
      "ve-evaluate": {
        "route": "challenge",
        "teaching": "<p>Elastic tissues can stretch and return towards their original shape. Muscles and elastic tissues have different roles in movement.</p>",
        "title": "Evaluate the claim",
        "intro": "<p>A student says: “When we breathe out, the lungs push the air out using their own muscles.”</p>",
        "prompt": "Evaluate this statement. (3 marks)",
        "kind": "written",
        "hints": [
          "Do the lungs have muscle that pushes air? What does happen?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>The lungs do not push air out with their own muscles.</li><li>At rest, expiration is passive: external intercostals and diaphragm relax and the elastic lungs recoil, reducing thorax volume.</li><li>Pressure rises above atmospheric so air moves out; in forced expiration the internal intercostal muscles contract.</li></ul><p>Any three.</p>",
        "model": "The statement is wrong. At rest, the external intercostal muscles and diaphragm relax and the stretched lungs recoil elastically, reducing the volume of the thorax. Pressure rises above atmospheric, so air moves out. Only in forced expiration do muscles, the internal intercostals, contract.",
        "next": null
      }
    },
    "ids": [
      "ve-diaphragm",
      "ve-pressure",
      "ve-volume",
      "ve-forced",
      "ve-explain",
      "ve-model",
      "ve-evaluate"
    ],
    "previousTask": {
      "ve-pressure": "ve-diaphragm",
      "ve-volume": "ve-pressure",
      "ve-forced": "ve-volume",
      "ve-explain": "ve-forced",
      "ve-model": "ve-explain",
      "ve-evaluate": "ve-model"
    }
  },
  "spirometryPractice": {
    "teaching": "<p>Tidal volume is the volume breathed in or out in each breath at rest; breathing rate is breaths per minute. Ventilation rate = tidal volume × breathing rate (dm³ min⁻¹). A spirometer records lung volume against time. Fibrosis thickens alveolar walls (longer diffusion distance); emphysema breaks down alveolar walls (smaller surface area, less elastic recoil); asthma narrows bronchioles (less airflow). A correlation does not prove a cause.</p>",
    "tasks": {
      "ld-term": {
        "route": "challenge",
        "teaching": "<p>Lung measurements can describe a single breath or a capacity. Both are measured in units of volume.</p>",
        "title": "Name the term",
        "intro": "<p>A person breathes in 0.5 dm³ in each resting breath.</p>",
        "prompt": "What is this volume called?",
        "kind": "choice",
        "choices": [
          [
            "tidal",
            "Tidal volume"
          ],
          [
            "pv",
            "Ventilation rate"
          ],
          [
            "rate",
            "Breathing rate"
          ],
          [
            "vital",
            "Total lung volume"
          ]
        ],
        "answer": "tidal",
        "hints": [
          "It is the volume per breath at rest."
        ],
        "correct": "The volume per resting breath is the tidal volume.",
        "retry": "Ventilation rate is per minute.",
        "model": "Tidal volume.",
        "next": "ld-rest"
      },
      "ld-rest": {
        "route": "challenge",
        "teaching": "<p>A rate describes an amount per unit time. Check the units attached to each quantity in the table.</p>",
        "title": "Calculate at rest",
        "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Breathing at rest and in exercise\"><table><caption>Simulated spirometer data</caption><thead><tr><th scope=\"col\">Condition</th><th scope=\"col\">Tidal volume / dm³</th><th scope=\"col\">Breaths per minute</th></tr></thead><tbody><tr><th scope=\"row\">Rest</th><td>0.5</td><td>12</td></tr><tr><th scope=\"row\">Exercise</th><td>2.0</td><td>30</td></tr></tbody></table></div>",
        "prompt": "Calculate the ventilation rate at rest.",
        "kind": "number",
        "answer": 6,
        "tolerance": 0.001,
        "unitLabel": "dm³ min⁻¹",
        "hints": [
          "Tidal volume × breathing rate."
        ],
        "correct": "0.5 × 12 = 6 dm³ min⁻¹.",
        "retry": "Multiply tidal volume by breaths per minute.",
        "model": "6 dm³ min⁻¹.",
        "next": "ld-times"
      },
      "ld-times": {
        "route": "challenge",
        "teaching": "<p>A ratio compares quantities on the same scale. Division can express the size of one quantity relative to another.</p>",
        "title": "Compare with exercise",
        "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Breathing at rest and in exercise\"><table><caption>Simulated spirometer data</caption><thead><tr><th scope=\"col\">Condition</th><th scope=\"col\">Tidal volume / dm³</th><th scope=\"col\">Breaths per minute</th></tr></thead><tbody><tr><th scope=\"row\">Rest</th><td>0.5</td><td>12</td></tr><tr><th scope=\"row\">Exercise</th><td>2.0</td><td>30</td></tr></tbody></table></div>",
        "prompt": "How many times greater is ventilation rate during exercise than at rest?",
        "kind": "number",
        "answer": 10,
        "tolerance": 0.001,
        "unitLabel": "times",
        "hints": [
          "Exercise: 2.0 × 30."
        ],
        "correct": "2.0 × 30 = 60 dm³ min⁻¹; ⟦60|6⟧ = 10 times.",
        "retry": "Calculate the exercise value first.",
        "model": "10 times.",
        "next": "ld-disease"
      },
      "ld-disease": {
        "route": "challenge",
        "teaching": "<p>An exchange surface separates two regions. Its structure influences the rate at which gases diffuse.</p>",
        "title": "Damaged alveolar walls",
        "intro": "<p>A patient’s alveolar walls have broken down, leaving fewer, larger air spaces. Their lungs also recoil less well.</p>",
        "prompt": "How does this affect gas exchange?",
        "kind": "choice",
        "choices": [
          [
            "emph",
            "Slower, because the surface area is smaller"
          ],
          [
            "fib",
            "Slower, because the diffusion distance is longer"
          ],
          [
            "asth",
            "Faster, because the air spaces are larger"
          ],
          [
            "none",
            "No change, because the lungs still fill with air"
          ]
        ],
        "answer": "emph",
        "hints": [
          "What happens to the total surface area when small spaces join into larger ones?"
        ],
        "correct": "Fewer, larger air spaces have a smaller total surface area, so less oxygen diffuses into the blood in a given time.",
        "retry": "The walls have broken down, not thickened. Compare the surface area of many small spaces with a few large ones.",
        "model": "Slower, because the surface area is smaller.",
        "next": "ld-fibrosis"
      },
      "ld-fibrosis": {
        "route": "challenge",
        "teaching": "<p>Diffusion rate depends on distance and surface area. Breathing also depends on how easily the thorax and lungs move.</p>",
        "title": "Explain fibrosis",
        "intro": "<p>People with pulmonary fibrosis are often breathless even at rest, and breathe faster.</p>",
        "prompt": "Explain why. (3 marks)",
        "kind": "written",
        "hints": [
          "What does fibrosis do to the alveolar walls?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Scar tissue thickens the alveolar walls, increasing the diffusion distance.</li><li>So oxygen diffuses into the blood more slowly / less oxygen reaches the blood.</li><li>Breathing faster increases ventilation to try to keep enough oxygen entering / fibrosis also makes lungs less elastic, reducing the volume per breath.</li></ul>",
        "model": "Fibrosis thickens the alveolar walls with scar tissue, increasing the diffusion distance, so less oxygen diffuses into the blood. The lungs are also stiffer, so each breath is smaller. Breathing faster increases ventilation to compensate.",
        "next": "ld-asthma"
      },
      "ld-asthma": {
        "route": "challenge",
        "teaching": "<p>Percentage change compares a difference with the starting quantity. Use the same units before comparing the values.</p>",
        "title": "Asthma and air flow",
        "intro": "<p>During an asthma attack, the volume a patient can breathe out in the first second falls from 3.6 dm³ to 2.7 dm³.</p>",
        "prompt": "Calculate the percentage decrease.",
        "kind": "number",
        "answer": 25,
        "tolerance": 0.05,
        "unitLabel": "%",
        "hints": [
          "⟦3.6 − 2.7|3.6⟧ × 100."
        ],
        "correct": "⟦0.9|3.6⟧ × 100% = 25%.",
        "retry": "Divide the decrease by the original value.",
        "model": "25%.",
        "next": "ld-evaluate"
      },
      "ld-evaluate": {
        "route": "challenge",
        "teaching": "<p>A correlation is a pattern between measured variables. Further evidence may be needed to establish a causal link.</p>",
        "title": "Evaluate the evidence",
        "intro": "<p>A study compared the number of cigarettes smoked per day with the death rate from lung cancer.</p><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Smoking and lung cancer\"><table><caption>Deaths from lung cancer per 100,000 people per year (simulated)</caption><thead><tr><th scope=\"col\">Cigarettes per day</th><th scope=\"col\">Deaths</th></tr></thead><tbody><tr><th scope=\"row\">0</th><td>10</td></tr><tr><th scope=\"row\">1–14</th><td>80</td></tr><tr><th scope=\"row\">15–24</th><td>140</td></tr><tr><th scope=\"row\">25 or more</th><td>230</td></tr></tbody></table></div>",
        "prompt": "A student concludes: “Smoking causes lung cancer.” Evaluate this conclusion using only these data. (3 marks)",
        "kind": "written",
        "hints": [
          "What do the data show, and what can they not show alone?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>For: a positive correlation: death rate rises with cigarettes per day (10 to 230).</li><li>A correlation alone does not prove cause; other factors (e.g. air pollution, occupation, age) may be involved / were not controlled.</li><li>The table does not give the number of people in each group, so it is not known whether each death rate is representative; other studies (or a mechanism) would be needed to support cause.</li></ul><p>Any three.</p>",
        "model": "There is a strong positive correlation: deaths rise from 10 to 230 per 100,000 as smoking increases. But on their own these data cannot show cause, as other factors such as pollution or occupation were not controlled, and the table does not give the number of people in each group, so each death rate may not be representative. Other studies and a known mechanism would be needed.",
        "next": null
      }
    },
    "ids": [
      "ld-term",
      "ld-rest",
      "ld-times",
      "ld-disease",
      "ld-fibrosis",
      "ld-asthma",
      "ld-evaluate"
    ],
    "previousTask": {
      "ld-rest": "ld-term",
      "ld-times": "ld-rest",
      "ld-disease": "ld-times",
      "ld-fibrosis": "ld-disease",
      "ld-asthma": "ld-fibrosis",
      "ld-evaluate": "ld-asthma"
    }
  },
  "takeHome": [
    "During inspiration, external intercostal muscles contract, the ribcage moves up and out, and the diaphragm contracts and flattens.",
    "Thorax volume increases, pressure falls below atmospheric pressure and air moves in.",
    "At rest, expiration is mainly passive: muscles relax, lungs recoil, thorax volume falls and pressure rises above atmospheric pressure, moving air out.",
    "In forced expiration, internal intercostal muscles contract, pulling the ribcage down and in."
  ]
};
