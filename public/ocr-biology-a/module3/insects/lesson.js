/* Copied AQA insect exchange lesson and Challenge, adapted for OCR Biology A. */
window.OcrInsectsCopy = {
  "concept": {
    "id": "insects",
    "title": "Gas exchange in single-celled organisms and insects",
    "spec": "OCR H420 3.1.1(f,h)",
    "needs": [],
    "key": [
      "Single-celled organisms exchange gases by diffusion across their <b>cell-surface membrane</b>: they have a large surface area to volume ratio and a short diffusion distance.",
      "Insects have a <b>tracheal system</b>. Air enters through <b>spiracles</b>, moves along <b>tracheae</b>, then into narrow <b>tracheoles</b> that reach the cells. Oxygen diffuses directly into the cells.",
      "Rhythmic <b>abdominal pumping</b> ventilates the tracheae. In a model of intense flight, <b>lactate</b> in muscle makes the water potential more negative, so water moves out of the tracheoles by osmosis and more air reaches the cells.",
      "Insects limit water loss with a <b>waterproof, waxy cuticle</b>, <b>spiracles that can close</b>, and hairs around the spiracles that trap moist air."
    ],
    "gate": "Every gas exchange system balances more exchange against more water loss. Insects show the trade-off clearly.",
    "st": 2,
    "qs": []
  },
  "challenge": {
    "teaching": "<p>Single-celled organisms exchange gases across their cell-surface membrane (large surface area to volume ratio, short distance). Insects use a tracheal system: air enters through spiracles, travels along tracheae into tracheoles that reach the cells, and oxygen diffuses into the cells. Abdominal pumping ventilates the tracheae. In a model of intense flight, lactate in muscles lowers water potential, so water leaves the tracheoles by osmosis and air moves further in. A waxy cuticle, closable spiracles and hairs reduce water loss.</p>",
    "tasks": {
      "in-path": {
        "route": "challenge",
        "title": "Follow the air",
        "intro": "<figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 200\" role=\"img\" aria-labelledby=\"in-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"in-fig-t\">Diagram of part of an insect tracheal system. An opening in the body wall, the spiracle, leads into a wide trachea. The trachea branches into narrower tubes and then into many fine tracheoles that end among muscle cells.</title><g transform=\"scale(0.857)\"><path d=\"M20 60H330V170H20Z\" fill=\"#f4ecd8\" stroke=\"#b39c6e\" stroke-width=\"3.5\"/><rect x=\"16\" y=\"104\" width=\"8\" height=\"18\" rx=\"3\" fill=\"#fff\" stroke=\"#8c6d46\" stroke-width=\"2.4\"/><path d=\"M24 113H110\" stroke=\"#8fa9c4\" stroke-width=\"9\" fill=\"none\"/><path d=\"M110 113L170 82M110 113L170 113M110 113L170 144\" stroke=\"#8fa9c4\" stroke-width=\"4.6\" fill=\"none\"/><path d=\"M170 82L215 70M170 82L215 92M170 113L215 104M170 113L215 122M170 144L215 136M170 144L215 156\" stroke=\"#8fa9c4\" stroke-width=\"2\" fill=\"none\"/><rect x=\"215\" y=\"66\" width=\"86\" height=\"94\" rx=\"8\" fill=\"#e7b5ad\" stroke=\"#c96f63\" stroke-width=\"2.4\"/></g><text x=\"4\" y=\"22\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">spiracle</text><text x=\"84\" y=\"22\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">trachea</text><text x=\"156\" y=\"22\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">tracheole</text><path d=\"M26 28L17 89\" stroke=\"#000\" stroke-width=\"1.1\"/><path d=\"M94 28L62 93\" stroke=\"#000\" stroke-width=\"1.1\"/><path d=\"M172 28L167 65\" stroke=\"#000\" stroke-width=\"1.1\"/><text x=\"17\" y=\"190\" font-size=\"14\" fill=\"#000\" text-anchor=\"start\">body wall</text><text x=\"283\" y=\"190\" font-size=\"14\" fill=\"#000\" text-anchor=\"end\">muscle cells</text><path d=\"M50 147L50 174\" stroke=\"#000\" stroke-width=\"1.1\"/><path d=\"M235 138L235 174\" stroke=\"#000\" stroke-width=\"1.1\"/></svg></div><figcaption>Simplified. Not to scale.</figcaption></figure><p>Oxygen travels from the air to a flight muscle cell in a locust.</p>",
        "prompt": "Which is the correct route?",
        "kind": "choice",
        "choices": [
          [
            "right",
            "Spiracle → trachea → tracheole → muscle cell"
          ],
          [
            "w1",
            "Trachea → spiracle → tracheole → muscle cell"
          ],
          [
            "w2",
            "Spiracle → blood → trachea → muscle cell"
          ],
          [
            "w3",
            "Tracheole → trachea → spiracle → muscle cell"
          ]
        ],
        "answer": "right",
        "hints": [
          "Air enters through openings on the body surface."
        ],
        "correct": "Air enters through spiracles, travels along tracheae into tracheoles, and oxygen diffuses into the cells.",
        "retry": "Spiracles are the openings.",
        "model": "Spiracle → trachea → tracheole → cell.",
        "next": "in-amoeba",
        "teaching": "<ul><li>Insect gas exchange uses a branching network of air-filled tubes rather than blood to deliver oxygen.</li><li>Follow the structures from the outside of the insect towards its tissues.</li></ul>"
      },
      "in-amoeba": {
        "route": "challenge",
        "title": "A single-celled organism",
        "intro": "<p>An amoeba has no lungs or gills.</p>",
        "prompt": "Why can it get enough oxygen by diffusion across its cell-surface membrane?",
        "kind": "choice",
        "choices": [
          [
            "ratio",
            "It has a large surface area to volume ratio and a short diffusion distance"
          ],
          [
            "slow",
            "It does not respire"
          ],
          [
            "blood",
            "It has blood that carries oxygen"
          ],
          [
            "pump",
            "It pumps oxygen in using ATP"
          ]
        ],
        "answer": "ratio",
        "hints": [
          "Think about size."
        ],
        "correct": "Its small size gives a large surface area to volume ratio and a short diffusion distance.",
        "retry": "Amoebae respire aerobically.",
        "model": "Large SA:V and short distance.",
        "next": "in-spiracle",
        "teaching": "<ul><li>Oxygen must cross a surface and then reach respiring parts of a cell.</li><li>Compare the available surface with the volume needing oxygen and consider how far molecules must travel.</li></ul>"
      },
      "in-spiracle": {
        "route": "challenge",
        "title": "Spiracles and water loss",
        "intro": "<p>Scientists measured water loss from insects with spiracles held open or closed (simulated).</p><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Water loss from insects\"><table><caption>Water lost / mg per hour</caption><thead><tr><th scope=\"col\">Spiracles</th><th scope=\"col\">Water loss</th></tr></thead><tbody><tr><th scope=\"row\">Open</th><td>1.8</td></tr><tr><th scope=\"row\">Closed</th><td>0.6</td></tr></tbody></table></div>",
        "prompt": "Calculate the percentage decrease in water loss when the spiracles are closed. Give your answer to the nearest whole number.",
        "kind": "number",
        "answer": 67,
        "tolerance": 0.5,
        "unitLabel": "%",
        "hints": [
          "Find the decrease, then compare it with the starting value."
        ],
        "correct": "⟦1.2|1.8⟧ × 100% = 66.7%, so 67%.",
        "retry": "Divide the decrease by the open value.",
        "model": "67%.",
        "next": "in-flight",
        "teaching": "<ul><li>Percentage decrease is the difference divided by the starting value, multiplied by 100.</li><li>For example, a fall from 8 to 6 is two divided by eight, then multiplied by 100, or 25%.</li></ul>"
      },
      "in-flight": {
        "route": "challenge",
        "title": "During flight",
        "intro": "<p>In a model of intense flight, lactate builds up in the flight muscles and the ends of the tracheoles contain less water than at rest.</p>",
        "prompt": "Explain why less water in the tracheoles helps the insect during flight. (3 marks)",
        "kind": "written",
        "hints": [
          "Start with lactate in the muscle."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Lactate builds up in the flight muscles, which lowers the water potential of the muscle cells.</li><li>Water moves out of the tracheoles into the muscle by osmosis.</li><li>Air (oxygen) moves further into the tracheoles / gas diffuses faster in air than in water, so more oxygen reaches the muscle.</li></ul>",
        "model": "In this model, flight muscles produce lactate, which makes their water potential more negative. Water moves from the tracheoles into the muscles by osmosis, so air fills more of each tracheole and oxygen reaches the muscle cells faster.",
        "next": "in-trade",
        "teaching": "<ul><li>Diffusion supplies oxygen to respiring cells.</li><li>The medium through which molecules travel and the distance they travel affect how quickly they reach the cells.</li></ul>"
      },
      "in-trade": {
        "route": "challenge",
        "title": "A trade-off",
        "intro": "<p>Insects need oxygen but must also conserve water.</p>",
        "prompt": "Which feature reduces water loss but also reduces gas exchange?",
        "kind": "choice",
        "choices": [
          [
            "spiracle",
            "Closing the spiracles"
          ],
          [
            "cuticle",
            "Having tracheoles close to every cell"
          ],
          [
            "pump",
            "Abdominal pumping"
          ],
          [
            "lactate",
            "Lactate in flight muscle"
          ]
        ],
        "answer": "spiracle",
        "hints": [
          "Which feature stops air entering?"
        ],
        "correct": "Closed spiracles reduce evaporation but also stop air entering, limiting gas exchange.",
        "retry": "The other features increase gas exchange.",
        "model": "Closing the spiracles.",
        "next": "in-hairs",
        "teaching": "<ul><li>A gas-exchange surface permits molecules to move between an organism and its surroundings.</li><li>A feature that restricts an opening can affect movement in both directions.</li></ul>"
      },
      "in-hairs": {
        "route": "challenge",
        "title": "Hairs around spiracles",
        "intro": "<p>Desert beetles have dense hairs around their spiracles.</p>",
        "prompt": "Explain how the hairs reduce water loss. (2 marks)",
        "kind": "written",
        "hints": [
          "What do the hairs trap?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Hairs trap moist air next to the spiracles.</li><li>This reduces the water potential gradient / concentration gradient of water vapour, so less water evaporates.</li></ul>",
        "model": "The hairs trap a layer of moist air around the spiracles. This reduces the water potential gradient between the tracheae and the outside air, so less water vapour diffuses out.",
        "next": "in-evaluate",
        "teaching": "<ul><li>Net diffusion depends on a difference in concentration between two regions.</li><li>Air movement around a surface can affect the concentration of water vapour next to it.</li></ul>"
      },
      "in-evaluate": {
        "route": "challenge",
        "title": "Evaluate the claim",
        "intro": "<p>The graph shows the CO₂ released by a resting cockroach over 30 minutes in a simulated study.</p><figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:20rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 300 237\" role=\"img\" aria-labelledby=\"in-co2-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"in-co2-fig-t\">Graph of carbon dioxide released by a resting cockroach over 30 minutes. The rate stays near zero, with a sharp burst up to 3 units about every 5 minutes, at 2, 7, 12, 17, 22 and 27 minutes.</title><path d=\"M75 14V182\" stroke=\"#e3e7e6\"/><path d=\"M109.83333333333333 14V182\" stroke=\"#e3e7e6\"/><path d=\"M144.66666666666666 14V182\" stroke=\"#e3e7e6\"/><path d=\"M179.5 14V182\" stroke=\"#e3e7e6\"/><path d=\"M214.33333333333331 14V182\" stroke=\"#e3e7e6\"/><path d=\"M249.16666666666669 14V182\" stroke=\"#e3e7e6\"/><path d=\"M284 14V182\" stroke=\"#e3e7e6\"/><path d=\"M75 182H284\" stroke=\"#e3e7e6\"/><path d=\"M75 158H284\" stroke=\"#e3e7e6\"/><path d=\"M75 134H284\" stroke=\"#e3e7e6\"/><path d=\"M75 110H284\" stroke=\"#e3e7e6\"/><path d=\"M75 86H284\" stroke=\"#e3e7e6\"/><path d=\"M75 62H284\" stroke=\"#e3e7e6\"/><path d=\"M75 38H284\" stroke=\"#e3e7e6\"/><path d=\"M75 14H284\" stroke=\"#e3e7e6\"/><text x=\"75\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">0</text><text x=\"109.83333333333333\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">5</text><text x=\"144.66666666666666\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">10</text><text x=\"179.5\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">15</text><text x=\"214.33333333333331\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">20</text><text x=\"249.16666666666669\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">25</text><text x=\"284\" y=\"201\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">30</text><text x=\"69\" y=\"186\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0.0</text><text x=\"69\" y=\"162\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">0.5</text><text x=\"69\" y=\"138\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">1.0</text><text x=\"69\" y=\"114\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">1.5</text><text x=\"69\" y=\"90\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">2.0</text><text x=\"69\" y=\"66\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">2.5</text><text x=\"69\" y=\"42\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">3.0</text><text x=\"69\" y=\"18\" font-size=\"14\" text-anchor=\"end\" fill=\"#000\">3.5</text><path d=\"M75 14V182H284\" stroke=\"#000\" fill=\"none\" stroke-width=\"1.2\"/><text x=\"179.5\" y=\"231\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">Time / minutes</text><text transform=\"translate(14 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">CO₂ released / arbitrary</text><text transform=\"translate(31 98) rotate(-90)\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">units</text><path d=\"M75.0 177.2L84.8 177.2L88.9 38.0L93.1 177.2L119.6 177.2L123.8 38.0L127.9 177.2L154.4 177.2L158.6 38.0L162.8 177.2L189.3 177.2L193.4 38.0L197.6 177.2L224.1 177.2L228.3 38.0L232.4 177.2L258.9 177.2L263.1 38.0L267.3 177.2L284.0 177.2\" stroke=\"#3b6fb6\" stroke-width=\"2.4\" fill=\"none\" stroke-linejoin=\"round\"/></svg></div><figcaption>Simulated data.</figcaption></figure>",
        "prompt": "A student says: “This proves that the cockroach exchanges gases only once every 5 minutes, when its spiracles open.” Evaluate this statement. (3 marks)",
        "kind": "written",
        "hints": [
          "What was measured, what was not measured, and what was assumed?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>For: the bursts are consistent with the spiracles opening about every 5 minutes and releasing CO₂ that has built up in the tracheae.</li><li>Against: the spiracles were not observed, so their opening is inferred, not proved.</li><li>Against: only CO₂ release was measured, not oxygen uptake / a small amount of CO₂ is released between bursts, so some gas exchange continues.</li><li>Against: respiration produces CO₂ all the time; it is stored in the tracheae and released in bursts.</li><li>Against: one resting cockroach / simulated data, so it cannot be generalised.</li></ul><p>Any three, including at least one point against.</p>",
        "model": "The bursts are consistent with the spiracles opening about every 5 minutes and releasing CO₂ that has built up. But the spiracles were not observed, so this is inferred. Only CO₂ release was measured, and a small amount is released between bursts, so gas exchange does not stop completely. The cockroach respires all the time; the CO₂ is stored and released in bursts. Only one resting cockroach was studied.",
        "next": null,
        "teaching": "<ul><li>An experiment measures particular variables; other events may be inferred rather than observed directly.</li><li>Check whether the data support a claim for every case or only for the conditions tested.</li></ul>"
      }
    },
    "ids": [
      "in-path",
      "in-amoeba",
      "in-spiracle",
      "in-flight",
      "in-trade",
      "in-hairs",
      "in-evaluate"
    ],
    "previousTask": {
      "in-amoeba": "in-path",
      "in-spiracle": "in-amoeba",
      "in-flight": "in-spiracle",
      "in-trade": "in-flight",
      "in-hairs": "in-trade",
      "in-evaluate": "in-hairs"
    }
  }
};
