/* Copied AQA heart lesson and Challenge, adapted for OCR Biology A. */
window.OcrHeartCopy = {
  "concept": {
    "id": "heart",
    "title": "The heart and the cardiac cycle",
    "spec": "OCR H420 3.1.2(e,f)",
    "needs": [],
    "key": [
      "The heart has two atria and two ventricles. <b>Atrioventricular valves</b> lie between the atria and ventricles; <b>semi-lunar valves</b> lie at the bases of the aorta and pulmonary artery.",
      "Valves open and close because of <b>pressure differences</b>: blood pushes a valve open when the pressure behind it is higher, and shut when the pressure in front is higher. This keeps blood flowing one way.",
      "The cardiac cycle: <b>atrial systole</b> (atria contract), <b>ventricular systole</b> (ventricles contract, atrioventricular valves close, semi-lunar valves open), <b>diastole</b> (heart muscle relaxes, semi-lunar valves close, chambers fill).",
      "<b>Cardiac output = stroke volume × heart rate.</b>"
    ],
    "gate": "On a pressure graph, a valve changes state wherever two lines cross. That rule answers most cardiac cycle questions.",
    "st": 2,
    "qs": []
  },
  "challenge": {
    "teaching": "<p>The heart has two atria and two ventricles. Atrioventricular valves lie between atria and ventricles; semi-lunar valves lie at the bases of the aorta and pulmonary artery. Valves open when pressure behind them is higher and close when pressure in front is higher, keeping flow one way. Cardiac cycle: atrial systole; ventricular systole (atrioventricular valves close, semi-lunar valves open); diastole (semi-lunar valves close, chambers fill). Cardiac output = stroke volume × heart rate.</p>",
    "tasks": {
      "he-valve": {
        "route": "challenge",
        "teaching": "<p>Heart valves are passive structures. They respond to pressure differences between regions of the heart.</p>",
        "title": "Which valve?",
        "intro": "<p>The ventricles contract and pressure in the left ventricle rises above pressure in the left atrium.</p>",
        "prompt": "What happens to the left atrioventricular valve?",
        "kind": "choice",
        "choices": [
          [
            "close",
            "It closes"
          ],
          [
            "open",
            "It opens"
          ],
          [
            "none",
            "It stays as it was"
          ],
          [
            "semi",
            "It becomes a semi-lunar valve"
          ]
        ],
        "answer": "close",
        "hints": [
          "Pressure in front of the valve is now higher."
        ],
        "correct": "Higher pressure in the ventricle pushes the atrioventricular valve shut, stopping backflow into the atrium.",
        "retry": "Valves close when pressure in front is higher.",
        "model": "It closes.",
        "next": "he-read"
      },
      "he-read": {
        "route": "challenge",
        "teaching": "<p>A pressure graph shows how pressure changes with time. Compare traces at the same point on the time axis.</p>",
        "title": "Read the graph",
        "intro": "<p>The graph shows pressure changes in the left side of the heart during one cardiac cycle.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"he-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"he-fig-t\">Graph of pressure against time for one cardiac cycle of 0.8 s in the left side of the heart. Aorta pressure stays between about 10 and 16 kPa. Left ventricle pressure is near zero until about 0.12 s, rises above aorta pressure at about 0.19 s, peaks at 16 kPa at 0.30 s, falls below aorta pressure at about 0.39 s and is near zero from 0.50 s. Left atrium pressure stays below 1.5 kPa, with a small peak of 1.2 kPa at 0.10 s.</title><path d=\"M58 14V182\" stroke=\"#e3e7e6\"/><path d=\"M86.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M114.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M142.75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M171 14V182\" stroke=\"#e3e7e6\"/><path d=\"M199.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M227.49999999999997 14V182\" stroke=\"#e3e7e6\"/><path d=\"M255.74999999999997 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M58 182H284\" stroke=\"#e3e7e6\"/><path d=\"M58 163.33333333333334H284\" stroke=\"#e3e7e6\"/><path d=\"M58 144.66666666666669H284\" stroke=\"#e3e7e6\"/><path d=\"M58 126H284\" stroke=\"#e3e7e6\"/><path d=\"M58 107.33333333333334H284\" stroke=\"#e3e7e6\"/><path d=\"M58 88.66666666666666H284\" stroke=\"#e3e7e6\"/><path d=\"M58 70H284\" stroke=\"#e3e7e6\"/><path d=\"M58 51.33333333333334H284\" stroke=\"#e3e7e6\"/><path d=\"M58 32.666666666666686H284\" stroke=\"#e3e7e6\"/><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"58\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.0</text><text x=\"114.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.2</text><text x=\"171\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.4</text><text x=\"227.49999999999997\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.6</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.8</text><text x=\"52\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"52\" y=\"148.66666666666669\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">4</text><text x=\"52\" y=\"111.33333333333334\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">8</text><text x=\"52\" y=\"74\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">12</text><text x=\"52\" y=\"36.666666666666686\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">16</text><path d=\"M58 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"171\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Time / s</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Pressure / kPa</text><path d=\"M58.0 83.1L72.1 84.9L86.3 86.8L100.4 87.7L114.5 81.2L128.6 56.9L142.8 40.1L156.9 42.0L171.0 64.4L185.1 70.0L199.3 73.7L213.4 75.6L227.5 77.5L255.7 80.3L284.0 83.1\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><text x=\"233.14999999999998\" y=\"66.26666666666667\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">aorta</text><path d=\"M58.0 178.3L72.1 173.6L86.3 171.7L100.4 135.3L114.5 79.3L128.6 45.7L142.8 32.7L156.9 34.5L171.0 70.0L185.1 135.3L199.3 177.3L213.4 178.3L227.5 178.3L255.7 178.3L284.0 178.3\" stroke=\"#3b6fb6\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><text x=\"151.225\" y=\"24.26666666666668\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">left ventricle</text><path d=\"M58.0 177.3L72.1 172.7L86.3 170.8L100.4 176.4L114.5 179.2L128.6 179.2L142.8 178.3L156.9 177.3L171.0 176.4L185.1 175.5L199.3 174.5L213.4 175.5L227.5 176.4L255.7 177.3L284.0 177.3\" stroke=\"#4d7a1f\" stroke-width=\"2.4\" fill=\"none\" stroke-dasharray=\"6 4\" stroke-linejoin=\"round\"/><text x=\"216.20000000000002\" y=\"164.26666666666665\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">left atrium</text></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "Between which times is the semi-lunar valve into the aorta open?",
        "kind": "choice",
        "choices": [
          [
            "30",
            "About 0.19 s to 0.39 s"
          ],
          [
            "05",
            "0.00 s to 0.10 s"
          ],
          [
            "50",
            "About 0.40 s to 0.80 s"
          ],
          [
            "15",
            "About 0.12 s to 0.19 s"
          ]
        ],
        "answer": "30",
        "hints": [
          "It is open only when ventricle pressure is higher than aorta pressure."
        ],
        "correct": "The left ventricle line is above the aorta line from about 0.19 s to 0.39 s, so the semi-lunar valve is open then.",
        "retry": "Find where the left ventricle line is above the aorta line.",
        "model": "About 0.19 s to 0.39 s.",
        "next": "he-output"
      },
      "he-output": {
        "route": "challenge",
        "teaching": "<p>A rate can combine an amount per event with the number of events per unit time. Check the requested units.</p>",
        "title": "Cardiac output",
        "intro": "<p>An athlete at rest has a heart rate of 50 beats per minute and a stroke volume of 100 cm³.</p>",
        "prompt": "Calculate the cardiac output in dm³ per minute.",
        "kind": "number",
        "answer": 5,
        "tolerance": 0.001,
        "unitLabel": "dm³ min⁻¹",
        "hints": [
          "Multiply the volume per beat by the beats per minute, then change to dm³."
        ],
        "correct": "50 × 100 = 5,000 cm³ = 5 dm³ per minute.",
        "retry": "Multiply, then convert cm³ to dm³.",
        "model": "5 dm³ min⁻¹.",
        "next": "he-rate"
      },
      "he-rate": {
        "route": "challenge",
        "teaching": "<p>One cardiac cycle contains one heartbeat. A rate in beats per minute counts events over 60 seconds.</p>",
        "title": "Heart rate from the graph",
        "intro": "<p>The graph shows pressure changes in the left side of the heart during one complete cardiac cycle.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"he-fig-rate-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"he-fig-rate-t\">Graph of pressure against time for one cardiac cycle of 0.8 s in the left side of the heart. Aorta pressure stays between about 10 and 16 kPa. Left ventricle pressure is near zero until about 0.12 s, rises above aorta pressure at about 0.19 s, peaks at 16 kPa at 0.30 s, falls below aorta pressure at about 0.39 s and is near zero from 0.50 s. Left atrium pressure stays below 1.5 kPa, with a small peak of 1.2 kPa at 0.10 s.</title><path d=\"M58 14V182\" stroke=\"#e3e7e6\"/><path d=\"M86.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M114.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M142.75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M171 14V182\" stroke=\"#e3e7e6\"/><path d=\"M199.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M227.49999999999997 14V182\" stroke=\"#e3e7e6\"/><path d=\"M255.74999999999997 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M58 182H284\" stroke=\"#e3e7e6\"/><path d=\"M58 163.33333333333334H284\" stroke=\"#e3e7e6\"/><path d=\"M58 144.66666666666669H284\" stroke=\"#e3e7e6\"/><path d=\"M58 126H284\" stroke=\"#e3e7e6\"/><path d=\"M58 107.33333333333334H284\" stroke=\"#e3e7e6\"/><path d=\"M58 88.66666666666666H284\" stroke=\"#e3e7e6\"/><path d=\"M58 70H284\" stroke=\"#e3e7e6\"/><path d=\"M58 51.33333333333334H284\" stroke=\"#e3e7e6\"/><path d=\"M58 32.666666666666686H284\" stroke=\"#e3e7e6\"/><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"58\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.0</text><text x=\"114.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.2</text><text x=\"171\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.4</text><text x=\"227.49999999999997\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.6</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.8</text><text x=\"52\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"52\" y=\"148.66666666666669\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">4</text><text x=\"52\" y=\"111.33333333333334\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">8</text><text x=\"52\" y=\"74\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">12</text><text x=\"52\" y=\"36.666666666666686\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">16</text><path d=\"M58 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"171\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Time / s</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Pressure / kPa</text><path d=\"M58.0 83.1L72.1 84.9L86.3 86.8L100.4 87.7L114.5 81.2L128.6 56.9L142.8 40.1L156.9 42.0L171.0 64.4L185.1 70.0L199.3 73.7L213.4 75.6L227.5 77.5L255.7 80.3L284.0 83.1\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><text x=\"233.14999999999998\" y=\"66.26666666666667\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">aorta</text><path d=\"M58.0 178.3L72.1 173.6L86.3 171.7L100.4 135.3L114.5 79.3L128.6 45.7L142.8 32.7L156.9 34.5L171.0 70.0L185.1 135.3L199.3 177.3L213.4 178.3L227.5 178.3L255.7 178.3L284.0 178.3\" stroke=\"#3b6fb6\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><text x=\"151.225\" y=\"24.26666666666668\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">left ventricle</text><path d=\"M58.0 177.3L72.1 172.7L86.3 170.8L100.4 176.4L114.5 179.2L128.6 179.2L142.8 178.3L156.9 177.3L171.0 176.4L185.1 175.5L199.3 174.5L213.4 175.5L227.5 176.4L255.7 177.3L284.0 177.3\" stroke=\"#4d7a1f\" stroke-width=\"2.4\" fill=\"none\" stroke-dasharray=\"6 4\" stroke-linejoin=\"round\"/><text x=\"216.20000000000002\" y=\"164.26666666666665\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">left atrium</text></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "Calculate the heart rate in beats per minute.",
        "kind": "number",
        "answer": 75,
        "tolerance": 0,
        "unitLabel": "beats per minute",
        "hints": [
          "How many of these cycles fit into one minute?"
        ],
        "correct": "⟦60|0.8⟧ = 75 beats per minute.",
        "retry": "How many 0.8 s cycles fit in 60 s?",
        "model": "75 beats per minute.",
        "next": "he-backflow"
      },
      "he-backflow": {
        "route": "challenge",
        "teaching": "<p>Valves open or close as pressures on their two sides change. Identify the regions on each side of the valve.</p>",
        "title": "Explain the valves",
        "intro": "<p>The graph shows pressure changes in the left side of the heart during one cardiac cycle.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"he-fig-back-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"he-fig-back-t\">Graph of pressure against time for one cardiac cycle of 0.8 s in the left side of the heart. Aorta pressure stays between about 10 and 16 kPa. Left ventricle pressure is near zero until about 0.12 s, rises above aorta pressure at about 0.19 s, peaks at 16 kPa at 0.30 s, falls below aorta pressure at about 0.39 s and is near zero from 0.50 s. Left atrium pressure stays below 1.5 kPa, with a small peak of 1.2 kPa at 0.10 s.</title><path d=\"M58 14V182\" stroke=\"#e3e7e6\"/><path d=\"M86.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M114.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M142.75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M171 14V182\" stroke=\"#e3e7e6\"/><path d=\"M199.25 14V182\" stroke=\"#e3e7e6\"/><path d=\"M227.49999999999997 14V182\" stroke=\"#e3e7e6\"/><path d=\"M255.74999999999997 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M58 182H284\" stroke=\"#e3e7e6\"/><path d=\"M58 163.33333333333334H284\" stroke=\"#e3e7e6\"/><path d=\"M58 144.66666666666669H284\" stroke=\"#e3e7e6\"/><path d=\"M58 126H284\" stroke=\"#e3e7e6\"/><path d=\"M58 107.33333333333334H284\" stroke=\"#e3e7e6\"/><path d=\"M58 88.66666666666666H284\" stroke=\"#e3e7e6\"/><path d=\"M58 70H284\" stroke=\"#e3e7e6\"/><path d=\"M58 51.33333333333334H284\" stroke=\"#e3e7e6\"/><path d=\"M58 32.666666666666686H284\" stroke=\"#e3e7e6\"/><path d=\"M58 14H284\" stroke=\"#e3e7e6\"/><text x=\"58\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.0</text><text x=\"114.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.2</text><text x=\"171\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.4</text><text x=\"227.49999999999997\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.6</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0.8</text><text x=\"52\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0</text><text x=\"52\" y=\"148.66666666666669\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">4</text><text x=\"52\" y=\"111.33333333333334\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">8</text><text x=\"52\" y=\"74\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">12</text><text x=\"52\" y=\"36.666666666666686\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">16</text><path d=\"M58 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"171\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Time / s</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Pressure / kPa</text><path d=\"M58.0 83.1L72.1 84.9L86.3 86.8L100.4 87.7L114.5 81.2L128.6 56.9L142.8 40.1L156.9 42.0L171.0 64.4L185.1 70.0L199.3 73.7L213.4 75.6L227.5 77.5L255.7 80.3L284.0 83.1\" stroke=\"#c8553d\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><text x=\"233.14999999999998\" y=\"66.26666666666667\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">aorta</text><path d=\"M58.0 178.3L72.1 173.6L86.3 171.7L100.4 135.3L114.5 79.3L128.6 45.7L142.8 32.7L156.9 34.5L171.0 70.0L185.1 135.3L199.3 177.3L213.4 178.3L227.5 178.3L255.7 178.3L284.0 178.3\" stroke=\"#3b6fb6\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/><text x=\"151.225\" y=\"24.26666666666668\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">left ventricle</text><path d=\"M58.0 177.3L72.1 172.7L86.3 170.8L100.4 176.4L114.5 179.2L128.6 179.2L142.8 178.3L156.9 177.3L171.0 176.4L185.1 175.5L199.3 174.5L213.4 175.5L227.5 176.4L255.7 177.3L284.0 177.3\" stroke=\"#4d7a1f\" stroke-width=\"2.4\" fill=\"none\" stroke-dasharray=\"6 4\" stroke-linejoin=\"round\"/><text x=\"216.20000000000002\" y=\"164.26666666666665\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">left atrium</text></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "Use the graph to explain how the valves keep blood flowing in one direction at 0.50 s. (3 marks)",
        "kind": "written",
        "hints": [
          "Compare atrium with ventricle, and ventricle with aorta."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Atrium pressure is higher than ventricle pressure, so the atrioventricular valve is open and the ventricle fills.</li><li>Aorta pressure (about 11.6 kPa) is much higher than ventricle pressure, so the semi-lunar valve is closed.</li><li>So blood cannot flow back from the aorta into the ventricle.</li></ul>",
        "model": "At 0.50 s, atrium pressure (about 0.8 kPa) is higher than ventricle pressure (about 0.5 kPa), so the atrioventricular valve is open and blood fills the ventricle. Aorta pressure (about 11.6 kPa) is much higher than ventricle pressure, so the semi-lunar valve is closed and blood cannot flow back.",
        "next": "he-wall"
      },
      "he-wall": {
        "route": "challenge",
        "teaching": "<p>Cardiac muscle contracts to generate pressure. Different circulatory routes can offer different resistance to blood flow.</p>",
        "title": "Thicker wall",
        "intro": "<p>The wall of the left ventricle is about three times thicker than the wall of the right ventricle.</p>",
        "prompt": "Why?",
        "kind": "choice",
        "choices": [
          [
            "body",
            "It pumps blood all round the body at higher pressure; the right pumps only to the lungs"
          ],
          [
            "more",
            "It pumps a larger volume of blood per beat"
          ],
          [
            "oxy",
            "It carries oxygenated blood, which is heavier"
          ],
          [
            "valves",
            "It has more valves"
          ]
        ],
        "answer": "body",
        "hints": [
          "Where does each ventricle send blood?"
        ],
        "correct": "The left ventricle generates higher pressure to pump blood through the whole systemic circulation.",
        "retry": "Both ventricles pump the same volume per beat.",
        "model": "Higher pressure for the systemic circulation.",
        "next": "he-evaluate"
      },
      "he-evaluate": {
        "route": "challenge",
        "teaching": "<p>Blood pumped per minute depends on both the volume per beat and the number of beats. A conclusion should account for all the data.</p>",
        "title": "Evaluate the claim",
        "intro": "<p>Athlete A: resting heart rate 50 beats per minute, stroke volume 100 cm³. Person B: resting heart rate 75 beats per minute, stroke volume 70 cm³.</p>",
        "prompt": "A student says: “Person B’s heart pumps more blood at rest, because their heart beats faster.” Evaluate this statement. (3 marks)",
        "kind": "written",
        "hints": [
          "Calculate both cardiac outputs."
        ],
        "criteria": "<p>Mark points:</p><ul><li>A: 50 × 100 = 5,000 cm³ (5.0 dm³) per minute.</li><li>B: 75 × 70 = 5,250 cm³ (5.25 dm³) per minute, so B does pump slightly more.</li><li>But the reason is not heart rate alone; cardiac output depends on stroke volume too, and the difference is small / single readings.</li></ul><p>Any three.</p>",
        "model": "A pumps 50 × 100 = 5,000 cm³ per minute and B pumps 75 × 70 = 5,250 cm³ per minute, so B does pump slightly more. But this is not simply because B’s heart beats faster: cardiac output also depends on stroke volume, which is larger in A. The difference is small and these are single readings.",
        "next": null
      }
    },
    "ids": [
      "he-valve",
      "he-read",
      "he-output",
      "he-rate",
      "he-backflow",
      "he-wall",
      "he-evaluate"
    ],
    "previousTask": {
      "he-read": "he-valve",
      "he-output": "he-read",
      "he-rate": "he-output",
      "he-backflow": "he-rate",
      "he-wall": "he-backflow",
      "he-evaluate": "he-wall"
    }
  }
};
