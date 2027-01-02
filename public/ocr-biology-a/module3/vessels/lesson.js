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
    "teaching": "<p>Arteries have thick walls with muscle and elastic tissue, a narrow lumen and smooth endothelium; elastic tissue stretches and recoils, maintaining pressure. Arterioles contract or relax to control blood flow. Veins have thin walls, a wide lumen and valves; pressure is low. Capillaries have an endothelium one cell thick and are numerous. Tissue fluid forms when hydrostatic pressure at the arteriole end forces water and small solutes out; most large plasma proteins stay in the blood. In the simplified model, water re-enters at the venule end by osmosis. The lymphatic system returns excess tissue fluid to the blood.</p>",
    "tasks": {
      "ve2-vein": {
        "route": "challenge",
        "teaching": "<p>Blood vessels differ in wall structure and lumen size. These features relate to the pressure and direction of blood flow.</p>",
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
        "next": "ve2-elastic"
      },
      "ve2-elastic": {
        "route": "challenge",
        "teaching": "<p>Elastic tissue can stretch and return towards its original shape. The heart produces a pulsatile flow rather than a continuous push.</p>",
        "title": "Elastic tissue",
        "intro": "<p>The aorta stretches when the left ventricle contracts and recoils when it relaxes.</p>",
        "prompt": "Explain how this helps blood flow. (2 marks)",
        "kind": "written",
        "hints": [
          "What happens to pressure during recoil?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Elastic tissue stretches during ventricular systole and recoils during diastole.</li><li>Recoil keeps the pressure high / pushes blood on, smoothing the flow.</li></ul>",
        "model": "When the ventricle contracts, the elastic tissue in the aorta stretches. As the ventricle relaxes, it recoils, pushing blood on and keeping the pressure high, so flow is smoother.",
        "next": "ve2-pressure"
      },
      "ve2-pressure": {
        "route": "challenge",
        "teaching": "<p>Pressures can act in opposite directions. A net value combines their effects and retains the appropriate units.</p>",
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
        "next": "ve2-protein"
      },
      "ve2-protein": {
        "route": "challenge",
        "teaching": "<p>A boundary can restrict substances according to their size. Solutes in blood differ in molecular size.</p>",
        "title": "Plasma proteins",
        "intro": "<p>Tissue fluid contains water and small solutes, but much less large plasma protein than blood.</p>",
        "prompt": "Why?",
        "kind": "choice",
        "choices": [
          [
            "large",
            "Most large plasma proteins are too large to pass through the capillary walls"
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
        "correct": "Water and small solutes can leave the capillary; most large plasma proteins are too large.",
        "retry": "Think about molecule size.",
        "model": "Most large plasma proteins are too large to leave.",
        "next": "ve2-oedema"
      },
      "ve2-oedema": {
        "route": "challenge",
        "teaching": "<p>Tissue fluid forms by filtration from capillaries. Lymphatic vessels return some tissue fluid to the blood.</p>",
        "title": "Swollen ankles",
        "intro": "<p>A person with high blood pressure develops swollen ankles caused by extra tissue fluid (oedema).</p>",
        "prompt": "Explain why high blood pressure can cause tissue fluid to build up. (3 marks)",
        "kind": "written",
        "hints": [
          "Think about hydrostatic pressure at both ends of the capillary."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Higher hydrostatic pressure at the arteriole end forces more fluid out.</li><li>Hydrostatic pressure at the venule end is also higher, so less water returns by osmosis.</li><li>The lymphatic system cannot remove the extra fluid fast enough, so it accumulates.</li></ul>",
        "model": "High blood pressure raises hydrostatic pressure in capillaries, forcing more fluid out at the arteriole end and allowing less to return by osmosis at the venule end. The lymphatic system cannot remove the excess fast enough, so tissue fluid builds up.",
        "next": "ve2-flow"
      },
      "ve2-flow": {
        "route": "challenge",
        "teaching": "<p>Arterioles contain smooth muscle in their walls. The radius of a vessel affects resistance to blood flow.</p>",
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
        "next": "ve2-evaluate"
      },
      "ve2-evaluate": {
        "route": "challenge",
        "teaching": "<p>A model simplifies a biological system. Evaluate both what it explains and the conditions or processes it leaves out.</p>",
        "title": "Evaluate the model",
        "intro": "<p>A textbook model says tissue fluid forms at the arteriole end of every capillary and is reabsorbed by osmosis at the venule end.</p>",
        "prompt": "Evaluate this model. (3 marks)",
        "kind": "written",
        "hints": [
          "What does it explain well? What does it leave out?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>For: it explains why fluid leaves at higher hydrostatic pressure and why plasma proteins draw water back.</li><li>Against: not all fluid is reabsorbed; the excess is returned by the lymphatic system, which the model omits.</li><li>It is simplified: pressures vary between capillaries and over time / not every capillary reabsorbs at its venule end.</li></ul><p>Any three.</p>",
        "model": "The model explains why fluid leaves where hydrostatic pressure is high and why plasma proteins draw water back. But not all the fluid returns this way: the excess is returned by the lymphatic system, which the model leaves out, and pressures vary between capillaries, so it is a simplification.",
        "next": null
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
