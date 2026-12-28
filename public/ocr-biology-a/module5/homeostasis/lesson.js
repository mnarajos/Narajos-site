/* Hidden OCR working copy; further review remains open. */
window.OcrLessonCopy = {
  "concept": {
    "id": "homeo",
    "title": "Principles of homeostasis",
    "spec": "OCR H420 5.1.1(c)",
    "needs": [],
    "key": [
      "<b>Homeostasis</b> in mammals involves physiological control systems that maintain the internal environment within restricted limits.",
      "It is important to keep core temperature and blood pH stable, because they affect enzymes. Blood glucose must be stable to supply respiration and to keep a stable water potential.",
      "<b>Negative feedback</b> brings a changed condition back towards its set point. Separate mechanisms for changes in each direction can improve control.",
      "<b>Positive feedback</b> amplifies a change. During an action potential, sodium entering depolarises the membrane, opening more voltage-gated sodium channels and allowing more sodium in.",
      "A <b>receptor</b> detects a change; an <b>effector</b>, such as a muscle or gland, produces a response."
    ],
    "gate": "Negative feedback restores; positive feedback amplifies. Homeostasis uses negative feedback.",
    "st": 1,
    "qs": []
  },
  "takeHome": [
    "Homeostasis uses physiological control systems to keep the internal environment within restricted limits; core temperature and blood pH must be stable because they affect enzymes, and blood glucose must be stable to supply respiration and keep a stable water potential.",
    "Negative feedback produces a response that moves a changed condition back towards its set point; separate mechanisms can correct changes in either direction.",
    "Positive feedback amplifies a change: sodium entry depolarises the membrane, opening more sodium channels and allowing more sodium in during an action potential.",
    "Receptors detect changes; effectors produce responses."
  ],
  "challenge": {
    "teaching": "<p>Homeostasis involves control systems that keep the internal environment within restricted limits. Core temperature and blood pH must be stable because they affect enzymes; blood glucose must be stable to supply respiration and keep a stable water potential. Negative feedback reduces a change and moves a condition towards its set point; separate mechanisms for changes in each direction give more control. Positive feedback amplifies a change. During an action potential, sodium entry depolarises the membrane, opening more sodium channels and allowing more sodium in.</p>",
    "tasks": {
      "ho-neg": {
        "route": "challenge",
        "title": "Negative feedback",
        "intro": "<p>Body temperature rises during exercise; sweating increases and temperature falls back.</p>",
        "prompt": "What type of control is this?",
        "kind": "choice",
        "choices": [
          [
            "neg",
            "Negative feedback"
          ],
          [
            "pos",
            "Positive feedback"
          ],
          [
            "reflex",
            "A simple reflex only"
          ],
          [
            "none",
            "No control"
          ]
        ],
        "answer": "neg",
        "hints": [
          "The change is reversed."
        ],
        "correct": "The response reverses the change, moving temperature towards its original level: negative feedback.",
        "retry": "Positive feedback makes the change bigger.",
        "model": "Negative feedback.",
        "next": "ho-pos"
      },
      "ho-pos": {
        "route": "challenge",
        "title": "Positive feedback",
        "intro": "<p>During an action potential, Na⁺ entering the axon causes more sodium channels to open.</p>",
        "prompt": "Why is this positive feedback?",
        "kind": "choice",
        "choices": [
          [
            "amp",
            "The change (depolarisation) causes more of the same change"
          ],
          [
            "restore",
            "It restores the resting potential"
          ],
          [
            "neg",
            "It reduces the original change"
          ],
          [
            "k",
            "It opens potassium channels"
          ]
        ],
        "answer": "amp",
        "hints": [
          "Does the response increase or reduce the change?"
        ],
        "correct": "Depolarisation opens more sodium channels, causing more depolarisation: the change is amplified.",
        "retry": "Positive feedback amplifies.",
        "model": "The change amplifies itself.",
        "next": "ho-enzyme"
      },
      "ho-enzyme": {
        "route": "challenge",
        "title": "Why temperature matters",
        "intro": "<p>An enzyme’s activity was measured at different temperatures (simulated).</p><div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Enzyme activity and temperature\"><table><caption>Relative activity / %</caption><thead><tr><th scope=\"col\">Temperature / °C</th><th scope=\"col\">Activity</th></tr></thead><tbody><tr><th scope=\"row\">33</th><td>70</td></tr><tr><th scope=\"row\">37</th><td>100</td></tr><tr><th scope=\"row\">41</th><td>85</td></tr><tr><th scope=\"row\">45</th><td>30</td></tr></tbody></table></div>",
        "prompt": "By how many percentage points does activity fall between 37 °C and 41 °C?",
        "kind": "number",
        "answer": 15,
        "tolerance": 0,
        "unitLabel": "percentage points",
        "hints": [
          "100 − 85."
        ],
        "correct": "100 − 85 = 15 percentage points.",
        "retry": "Subtract the 41 °C value from the 37 °C value.",
        "model": "15.",
        "next": "ho-explain"
      },
      "ho-explain": {
        "route": "challenge",
        "title": "Explain the fall",
        "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Enzyme activity and temperature\"><table><caption>Relative activity / %</caption><thead><tr><th scope=\"col\">Temperature / °C</th><th scope=\"col\">Activity</th></tr></thead><tbody><tr><th scope=\"row\">33</th><td>70</td></tr><tr><th scope=\"row\">37</th><td>100</td></tr><tr><th scope=\"row\">41</th><td>85</td></tr><tr><th scope=\"row\">45</th><td>30</td></tr></tbody></table></div>",
        "prompt": "Use the data to suggest why keeping a person’s core temperature within a narrow range can matter. (2 marks)",
        "kind": "written",
        "hints": [
          "Use the table and what happens to enzymes."
        ],
        "criteria": "<p>Possible points:</p><ul><li>In this simulated example the measured enzyme has lower activity at 33 °C and 41 °C than at 37 °C.</li><li>Temperature changes can alter enzyme activity and affect metabolic reactions; sufficiently high temperatures can denature enzymes.</li></ul>",
        "model": "In this example the measured enzyme is less active at 33 °C and 41 °C than at 37 °C. Temperature changes can affect enzyme-controlled reactions, and sufficiently high temperatures can denature enzymes. The table alone does not establish the cause of the fall or the optimum of every enzyme.",
        "next": "ho-glucose"
      },
      "ho-glucose": {
        "route": "challenge",
        "title": "Why stable glucose?",
        "intro": "<p>Blood glucose concentration is kept within narrow limits.</p>",
        "prompt": "Give two reasons why. (2 marks)",
        "kind": "written",
        "hints": [
          "Respiration and water potential."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Glucose is needed for respiration, so too little means cells cannot make enough ATP.</li><li>Glucose affects the water potential of the blood; too much would cause water to leave cells by osmosis.</li></ul>",
        "model": "Cells need a steady supply of glucose for respiration. Glucose also affects the water potential of the blood: too high a concentration would draw water out of cells by osmosis.",
        "next": "ho-separate"
      },
      "ho-separate": {
        "route": "challenge",
        "title": "Separate mechanisms",
        "intro": "<p>The body has one mechanism to raise blood glucose and a different one to lower it.</p>",
        "prompt": "What is the advantage of separate mechanisms?",
        "kind": "choice",
        "choices": [
          [
            "control",
            "A greater degree of control, in both directions"
          ],
          [
            "cheap",
            "It uses less energy"
          ],
          [
            "pos",
            "It allows positive feedback"
          ],
          [
            "none",
            "There is no advantage"
          ]
        ],
        "answer": "control",
        "hints": [
          "See the key points on negative feedback."
        ],
        "correct": "Having separate mechanisms for increases and decreases gives a greater degree of control.",
        "retry": "Think about control in each direction.",
        "model": "More control.",
        "next": "ho-evaluate"
      },
      "ho-evaluate": {
        "route": "challenge",
        "title": "Evaluate the claim",
        "intro": "<p>A student says: “Positive feedback is always harmful, because it moves the body away from normal.”</p>",
        "prompt": "Evaluate this statement. (3 marks)",
        "kind": "written",
        "hints": [
          "Use the action potential example."
        ],
        "criteria": "<p>Mark points:</p><ul><li>For: positive feedback does amplify changes away from the starting level, which could be harmful if uncontrolled.</li><li>Against: in an action potential, positive feedback opens more sodium channels, producing a rapid, full depolarisation, which is useful.</li><li>It is followed by mechanisms that end it (sodium channels close / potassium channels open), so it is not always harmful.</li></ul>",
        "model": "Positive feedback does amplify change, which could be harmful if it continued. But during an action potential it quickly opens more sodium channels, giving a rapid, full depolarisation, which is essential; it is then stopped as sodium channels close. So it is not always harmful.",
        "next": null
      }
    },
    "ids": [
      "ho-neg",
      "ho-pos",
      "ho-enzyme",
      "ho-explain",
      "ho-glucose",
      "ho-separate",
      "ho-evaluate"
    ],
    "previousTask": {
      "ho-pos": "ho-neg",
      "ho-enzyme": "ho-pos",
      "ho-explain": "ho-enzyme",
      "ho-glucose": "ho-explain",
      "ho-separate": "ho-glucose",
      "ho-evaluate": "ho-separate"
    }
  }
};
