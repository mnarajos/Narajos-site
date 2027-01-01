/* Copied AQA vessels and tissue fluid lesson and Challenge, adapted for OCR Biology A. */
window.OcrVesselsCopy = {
  "concept": {
    "id": "vessels",
    "title": "Blood vessels and tissue fluid",
    "spec": "OCR H420 3.1.2(c,d)",
    "needs": [],
    "key": [
      "<b>Arteries</b>: thick walls with muscle and elastic tissue, narrow lumen and a smooth <span data-context-vocabulary='endothelium'>endothelium</span> (the inner lining). The elastic tissue stretches and recoils, keeping the pressure high and smoothing the flow. An outer coat containing protein (collagen) stops the wall splitting under high pressure.",
      "<b>Arterioles</b>: muscle in the wall contracts or relaxes to control blood flow to tissues.",
      "<b>Veins</b>: thin walls, wide lumen, valves to stop backflow; blood is at low pressure.",
      "<b>Capillaries</b>: endothelium one cell thick, narrow, and very numerous, giving a large surface area and short diffusion distance.",
      "<b>Tissue fluid</b> forms when capillary hydrostatic pressure drives water and small solutes out into the spaces between cells. Much of the plasma protein remains in the blood. The <b>lymphatic system</b> collects tissue fluid and returns it to the blood. In the simplified capillary model, lower hydrostatic pressure near the venule end can allow water to re-enter by <b>osmosis</b> when blood water potential is lower than that of the tissue fluid."
    ],
    "gate": "Explain what drives filtration, then follow the routes by which water and tissue fluid return to the blood.",
    "st": 2,
    "qs": []
  },
  "challenge": {
    "teaching": "<p>Arteries have thick walls with muscle and elastic tissue, a narrow lumen and smooth endothelium; elastic tissue stretches and recoils, maintaining pressure. Arterioles contract or relax to control blood flow. Veins have thin walls, a wide lumen and valves; pressure is low. Capillaries have an endothelium one cell thick and are numerous. Tissue fluid forms when hydrostatic pressure at the arteriole end forces water and small solutes out; plasma proteins stay in the blood. In the simplified model, water re-enters at the venule end by osmosis. The lymphatic system returns excess tissue fluid to the blood.</p>",
    "tasks": {
      "ve2-vein": {
        "route": "challenge",
        "title": "Identify the vessel",
        "intro": "<p>A blood vessel has a thin wall, a wide lumen and valves.</p>",
        "prompt": "What type of vessel is it?",
        "kind": "choice",
        "choices": [
          [
            "vein",
            "A vein"
          ],
          [
            "artery",
            "An artery"
          ],
          [
            "cap",
            "A capillary"
          ],
          [
            "arteriole",
            "An arteriole"
          ]
        ],
        "answer": "vein",
        "hints": [
          "Which vessel carries low-pressure blood and has valves?"
        ],
        "correct": "Veins have thin walls, wide lumens and valves to stop backflow at low pressure.",
        "retry": "Arteries have thick, muscular, elastic walls.",
        "model": "A vein.",
        "next": "ve2-elastic",
        "teaching": "<ul><li>Vessel types differ in wall structure, lumen size and the pressure of blood they carry.</li><li>Use the combination of features rather than relying on one feature alone.</li></ul>"
      },
      "ve2-elastic": {
        "route": "challenge",
        "title": "Elastic tissue",
        "intro": "<p>The aorta stretches when the left ventricle contracts and recoils when it relaxes.</p>",
        "prompt": "Explain how this helps blood flow. (2 marks)",
        "kind": "written",
        "hints": [
          "What happens to pressure during recoil?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Elastic tissue stretches during ventricular systole and recoils during diastole.</li><li>Recoil keeps the pressure high / pushes blood on, smoothing the flow.</li></ul>",
        "model": "When the ventricle contracts, the elastic tissue in the aorta stretches. As the ventricle relaxes, it recoils, pushing blood on and keeping the pressure high, so flow is smoother.",
        "next": "ve2-pressure",
        "teaching": "<ul><li>Elastic material can store energy when stretched and release it as it recoils.</li><li>Consider how changes in the vessel wall affect blood when the heart relaxes.</li></ul>"
      },
      "ve2-pressure": {
        "route": "challenge",
        "title": "Net movement of fluid",
        "intro": "<p>At the arteriole end of a capillary, hydrostatic pressure is 4.3 kPa outwards and the effect of plasma proteins (osmosis) draws water in at 3.3 kPa.</p>",
        "prompt": "What is the net pressure forcing fluid out, in kPa?",
        "kind": "number",
        "answer": 1,
        "tolerance": 0.001,
        "unitLabel": "kPa",
        "hints": [
          "The two effects act in opposite directions."
        ],
        "correct": "4.3 − 3.3 = 1.0 kPa outwards, so tissue fluid forms.",
        "retry": "Subtract the inward value from the outward value.",
        "model": "1.0 kPa.",
        "next": "ve2-protein",
        "teaching": "<ul><li>When two effects act in opposite directions, compare their magnitudes by subtraction.</li><li>For example, 5 kPa outwards opposed by 2 kPa inwards gives 3 kPa net outwards.</li></ul>"
      },
      "ve2-protein": {
        "route": "challenge",
        "title": "Plasma proteins",
        "intro": "<p>Tissue fluid contains glucose, ions and water, but almost no plasma proteins.</p>",
        "prompt": "Why?",
        "kind": "choice",
        "choices": [
          [
            "large",
            "Plasma proteins are too large to be forced out through the capillary walls"
          ],
          [
            "used",
            "Cells use all the proteins"
          ],
          [
            "lymph",
            "The lymph removes them instantly"
          ],
          [
            "active",
            "Proteins are actively pumped back"
          ]
        ],
        "answer": "large",
        "hints": [
          "Which substances are forced out?"
        ],
        "correct": "Only water and small solutes are forced out; plasma proteins are too large and stay in the blood.",
        "retry": "Think about molecule size.",
        "model": "Proteins are too large to leave.",
        "next": "ve2-oedema",
        "teaching": "<ul><li>Capillary walls allow some substances to pass between blood and tissue fluid.</li><li>Consider how molecular size affects movement through the wall.</li></ul>"
      },
      "ve2-oedema": {
        "route": "challenge",
        "title": "Swollen ankles",
        "intro": "<p>A person with high blood pressure develops swollen ankles caused by extra tissue fluid (oedema).</p>",
        "prompt": "Explain why high blood pressure can cause tissue fluid to build up. (3 marks)",
        "kind": "written",
        "hints": [
          "Think about hydrostatic pressure at both ends of the capillary."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Higher hydrostatic pressure at the arteriole end forces more fluid out.</li><li>Hydrostatic pressure at the venule end is also higher, so less water returns by osmosis.</li><li>The lymphatic system cannot remove the extra fluid fast enough, so it accumulates.</li></ul>",
        "model": "High blood pressure raises hydrostatic pressure in capillaries, forcing more fluid out at the arteriole end and allowing less to return by osmosis at the venule end. The lymphatic system cannot remove the excess fast enough, so tissue fluid builds up.",
        "next": "ve2-flow",
        "teaching": "<ul><li>Tissue fluid volume depends on movement out of capillaries, return to the blood and drainage into lymph vessels.</li><li>Consider how a change in pressure could alter the balance between these movements.</li></ul>"
      },
      "ve2-flow": {
        "route": "challenge",
        "title": "Arterioles in exercise",
        "intro": "<p>During exercise, muscle in the walls of arterioles supplying the skeletal muscles relaxes.</p>",
        "prompt": "What is the effect?",
        "kind": "choice",
        "choices": [
          [
            "more",
            "The arterioles widen, so more blood flows to the skeletal muscles"
          ],
          [
            "less",
            "The arterioles narrow, so less blood flows to the muscles"
          ],
          [
            "same",
            "Blood flow does not change"
          ],
          [
            "veins",
            "Blood is diverted into veins"
          ]
        ],
        "answer": "more",
        "hints": [
          "Relaxed muscle in the wall widens the lumen."
        ],
        "correct": "Relaxation widens the arterioles, increasing blood flow to the muscles.",
        "retry": "Contraction narrows the lumen.",
        "model": "More blood flows to the muscles.",
        "next": "ve2-evaluate",
        "teaching": "<ul><li>The lumen is the space through which blood flows.</li><li>Changes in the diameter of a vessel affect resistance to flow.</li></ul>"
      },
      "ve2-evaluate": {
        "route": "challenge",
        "title": "Evaluate the model",
        "intro": "<p>A textbook model says tissue fluid forms at the arteriole end of every capillary and is reabsorbed by osmosis at the venule end.</p>",
        "prompt": "Evaluate this model. (3 marks)",
        "kind": "written",
        "hints": [
          "What does it explain well? What does it leave out?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>For: it explains why fluid leaves at higher hydrostatic pressure and why plasma proteins draw water back.</li><li>Against: not all fluid is reabsorbed; the excess is returned by the lymphatic system, which the model omits.</li><li>It is simplified: pressures vary between capillaries and over time / not every capillary reabsorbs at its venule end.</li></ul><p>Any three.</p>",
        "model": "The model explains why fluid leaves where hydrostatic pressure is high and why plasma proteins draw water back. But not all the fluid returns this way: the excess is returned by the lymphatic system, which the model leaves out, and pressures vary between capillaries, so it is a simplification.",
        "next": null,
        "teaching": "<ul><li>A model can describe a useful general pattern while omitting variation between tissues.</li><li>Consider the roles of pressure differences and lymphatic drainage when judging its limitations.</li></ul>"
      }
    },
    "ids": [
      "ve2-vein",
      "ve2-elastic",
      "ve2-pressure",
      "ve2-protein",
      "ve2-oedema",
      "ve2-flow",
      "ve2-evaluate"
    ],
    "previousTask": {
      "ve2-elastic": "ve2-vein",
      "ve2-pressure": "ve2-elastic",
      "ve2-protein": "ve2-pressure",
      "ve2-oedema": "ve2-protein",
      "ve2-flow": "ve2-oedema",
      "ve2-evaluate": "ve2-flow"
    }
  }
};
