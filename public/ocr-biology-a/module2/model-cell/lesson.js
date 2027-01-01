/* OCR Biology A: unmerged working copy; review remains in progress. */
window.OcrModelCellCopy = {
  "concept": {
    "id": "sav",
    "title": "Surface area to volume and model cells",
    "spec": "OCR H420 2.1.5(d), 3.1.1(a–b)",
    "needs": [],
    "key": [
      "The size and metabolic rate of an organism affect the amount of each substance it must exchange with its environment.",
      "For similarly shaped organisms, surface area to volume ratio decreases as size increases. Diffusion across the outer surface may not supply inner cells fast enough, and the diffusion distance to those cells is longer.",
      "Many larger organisms have <b>specialised exchange surfaces</b> (such as gills, lungs or villi) and <b>mass transport</b> systems. Some organisms have a <b>flattened shape</b> that shortens diffusion distances.",
      "Efficient exchange surfaces have a <b>large surface area</b>, a <b>short diffusion distance</b> and a <b>steep concentration gradient</b> that is maintained. Root hair cells provide a large surface area; alveoli have thin walls. Ventilation and blood flow help maintain gradients at alveoli and gills.",
      "Small mammals have a relatively large surface area to volume ratio. In comparable cool conditions, this can increase heat loss per unit mass and the metabolic heat needed to maintain body temperature.",
      "In a model-cell investigation, agar cubes containing an indicator are placed in a suitable solution. The changing colour gives an estimate of how far the solution has penetrated.",
      "Measure the time for the colour change to reach the centre of cubes of different sizes. Keep solution composition and concentration, temperature, solution volume and agar composition the same, and repeat each size.",
      "Alternatively, remove cubes after the same measured time, before the smallest cube is fully penetrated. Cut them and measure how far the colour boundary moved from a face. Divide penetration depth by time to estimate a mean boundary movement rate; it is an indirect measure of diffusion.",
      "A longer time to reach the centre is not by itself a direct measurement of diffusion speed. Agar has no cell-surface membrane, metabolism or transport system, so it is a limited model of a living cell."
    ],
    "gate": "Surface area, diffusion distance and maintained gradients help explain adaptations for exchange.",
    "st": 1,
    "qs": []
  },
  "takeHome": [
    "For similar shapes, as size increases, surface area to volume ratio falls; compare ratios, not total surface areas. Diffusion may then be too slow for inner cells.",
    "Exchange surfaces have a large area and short diffusion distance; ventilation and blood flow maintain concentration gradients. Mass transport can move substances around larger organisms.",
    "In cool conditions, small mammals can lose heat quickly relative to body mass, increasing the metabolic heat needed.",
    "In agar model cells, compare colour-change time to the centre, controlling conditions and repeating; agar is not a living cell."
  ],
  "challenge": {
    "teaching": "<p>For similarly shaped organisms, surface area to volume ratio decreases as size increases. Diffusion across the outer surface may then be too slow to supply inner cells, and diffusion distances are longer. Many larger organisms have specialised exchange surfaces and mass transport; some have flattened shapes. Efficient exchange surfaces have a large area, short diffusion distance and maintained concentration gradient. In comparable cool conditions, small mammals can lose heat faster per unit mass and may need more metabolic heat to maintain body temperature.</p>",
    "tasks": {
      "sa-ratio": {
        "route": "challenge",
        "title": "Which cube?",
        "intro": "<p>Three agar cubes have sides of 1 cm, 2 cm and 3 cm.</p>",
        "prompt": "Which cube has the largest surface area to volume ratio?",
        "kind": "choice",
        "choices": [
          [
            "1",
            "The 1 cm cube"
          ],
          [
            "2",
            "The 2 cm cube"
          ],
          [
            "3",
            "The 3 cm cube"
          ],
          [
            "same",
            "They are all the same"
          ]
        ],
        "answer": "1",
        "hints": [
          "For a cube of side L, the ratio is 6 ÷ L."
        ],
        "correct": "The 1 cm cube: ⟦6 cm²|1 cm³⟧ = 6:1, compared with 3:1 and 2:1.",
        "retry": "For cubes of the same shape, a smaller cube has a larger surface area to volume ratio.",
        "model": "The 1 cm cube.",
        "teaching": "<ul><li>Surface area measures the outside of an object; volume measures the space inside it.</li><li>When every length is scaled by the same factor, area changes by its square and volume by its cube.</li></ul>",
        "next": "sa-calc"
      },
      "sa-calc": {
        "route": "challenge",
        "title": "Calculate the ratio",
        "intro": "<p>A cuboid of agar measures 4 cm × 2 cm × 1 cm.</p>",
        "prompt": "Calculate its surface area to volume ratio. Enter the first number of the ratio to 1 (for 2.5 : 1, enter 2.5).",
        "kind": "number",
        "answer": 3.5,
        "tolerance": 0.01,
        "unitLabel": "",
        "hints": [
          "Find the total area of all six faces, then compare it with the volume."
        ],
        "correct": "Surface area = 2(8 + 4 + 2) = 28 cm². Volume = 8 cm³. ⟦28|8⟧ = 3.5:1.",
        "retry": "Add the areas of all six faces.",
        "model": "3.5:1.",
        "teaching": "<ul><li>A cuboid has three pairs of equal rectangular faces. Add the areas of all six faces and divide by its volume.</li><li>For a cuboid of 3 cm by 2 cm by 2 cm, the surface area is 32 cm² and the volume is 12 cm³.</li></ul>",
        "next": "sa-time"
      },
      "sa-time": {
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
        "correct": "In these simulated data, each doubling of side length increases the time fourfold. Larger cubes have a longer distance to the centre; these data do not establish a universal fourfold rule.",
        "retry": "Divide each time by the one before.",
        "model": "About four times longer for each doubling.",
        "teaching": "<ul><li>A multiplicative comparison asks how many times one value is another.</li><li>For example, the sequence 3, 6, 12 doubles at each step.</li></ul>",
        "next": "sa-plan"
      },
      "sa-explain": {
        "route": "challenge",
        "title": "Why large animals need lungs",
        "intro": "<p>In this comparison, a 1 mm-thick flatworm has a larger surface area to volume ratio and shorter diffusion distance than a mouse. The flatworm obtains enough oxygen by diffusion across its body surface; the mouse cannot.</p>",
        "prompt": "Explain why a mouse needs specialised exchange surfaces and a transport system. (3 marks)",
        "kind": "written",
        "hints": [
          "Use surface area to volume ratio and diffusion distance."
        ],
        "criteria": "<p>Mark points:</p><ul><li>The mouse has a smaller surface area to volume ratio in this comparison.</li><li>Diffusion across the body surface is too slow to meet its needs / the diffusion distance to inner cells is long.</li><li>Lungs provide a large exchange surface and blood carries oxygen to cells.</li></ul>",
        "model": "The mouse has a smaller surface area relative to its volume, so its body surface cannot supply enough oxygen. Its inner cells also have a longer diffusion distance. Lungs provide a large exchange surface and blood carries oxygen to cells.",
        "teaching": "<ul><li>Diffusion is net movement from a higher to a lower concentration.</li><li>Consider the area available for exchange, the distance to cells and how supply reaches different parts of an organism.</li></ul>",
        "next": "sa-shrew"
      },
      "sa-shrew": {
        "route": "challenge",
        "title": "Heat loss in small mammals",
        "intro": "<p>In a simplified comparison in a cool environment, a pygmy shrew has a much larger surface area to volume ratio than an elephant. Assume similar insulation and skin-to-air temperature difference.</p>",
        "prompt": "Which prediction best follows from these assumptions?",
        "kind": "choice",
        "choices": [
          [
            "shrew",
            "The shrew can lose heat faster per unit body mass and need more metabolic heat per unit mass"
          ],
          [
            "elephant",
            "The elephant loses heat faster per gram"
          ],
          [
            "same",
            "Both lose heat at the same rate per gram"
          ],
          [
            "vol",
            "The shrew has a smaller surface area to volume ratio"
          ]
        ],
        "answer": "shrew",
        "hints": [
          "Small animals have a large surface area to volume ratio."
        ],
        "correct": "Under these assumptions, the shrew can lose heat faster per unit mass and require more metabolic heat to maintain its body temperature.",
        "retry": "Which has more surface per unit of volume?",
        "model": "The shrew can lose heat faster per unit body mass under these assumptions.",
        "teaching": "<ul><li>Heat can be transferred across a body surface to cooler surroundings.</li><li>For a fair comparison, consider surface area relative to mass and state assumptions about insulation and temperature.</li></ul>",
        "next": "sa-rate"
      },
      "sa-rate": {
        "route": "challenge",
        "title": "Metabolic rate per gram",
        "intro": "<p>In simulated data, a 20 g mouse uses 0.06 cm³ of oxygen per gram per minute, and a 70 kg human uses 0.004 cm³ per gram per minute.</p>",
        "prompt": "How many times greater is the mouse’s oxygen use per gram?",
        "kind": "number",
        "answer": 15,
        "tolerance": 0,
        "unitLabel": "times",
        "hints": [
          "⟦0.06|0.004⟧."
        ],
        "correct": "⟦0.06|0.004⟧ = 15 times.",
        "retry": "Divide the mouse value by the human value.",
        "model": "15 times.",
        "teaching": "<ul><li>To compare two rates expressed in the same units, divide one by the other.</li><li>For example, a rate of 12 compared with a rate of 4 is three times as large.</li></ul>",
        "next": "sa-evaluate"
      },
      "sa-evaluate": {
        "route": "challenge",
        "title": "Evaluate the model",
        "intro": "<p>A student uses agar cubes to model how diffusion into animals changes with size.</p>",
        "prompt": "Evaluate agar cubes as a model of oxygen supply to a large animal. (3 marks)",
        "kind": "written",
        "hints": [
          "What does the model show well, and what does it leave out?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>For: it shows that larger cubes have smaller SA:V and longer diffusion distances / longer time for the colour change to reach the centre.</li><li>Against: animals are not cubes / have specialised exchange surfaces.</li><li>Against: animals have mass transport (blood) and use oxygen in respiration, which the agar does not.</li></ul><p>Any three.</p>",
        "model": "The cubes show well that as size increases, surface area to volume ratio falls and the centre takes longer to reach. But animals are not simple cubes, they have specialised exchange surfaces, they use oxygen in respiration, and blood carries oxygen around the body, so the model leaves out key features.",
        "teaching": "<ul><li>A model represents selected features of a more complex system; it is not the system itself.</li><li>For example, a map can show distance well while leaving out traffic. Consider both the useful comparison and the omitted features.</li></ul>",
        "next": null
      },
      "sa-plan": {
        "route": "challenge",
        "title": "Plan a model-cell investigation",
        "intro": "<p>You have indicator-containing agar cubes of different sizes and a suitable solution that changes the indicator colour as it penetrates.</p>",
        "prompt": "Plan how to compare penetration in different cube sizes. Include a measurement, how you will estimate a mean boundary movement rate, two controls, repeats and one limitation. (6 marks)",
        "kind": "written",
        "hints": [
          "Consider using the same measured time for each cube, then cut the cube to measure the distance from a face to the colour boundary. What must be kept the same?"
        ],
        "criteria": "<p>Possible points:</p><ul><li>Use measured cubes of different side lengths and place each in the solution for the same measured time, short enough that every cube retains a core of unchanged colour.</li><li>Cut each cube and measure penetration depth from a face to the colour boundary.</li><li>Divide depth by time to estimate a mean boundary movement rate.</li><li>Control two suitable variables, such as solution concentration, temperature, solution volume or agar composition.</li><li>Repeat each size and calculate a mean.</li><li>Give a limitation: the indicator boundary is an indirect estimate, or agar has no cell-surface membrane.</li></ul>",
        "model": "Use cubes with measured side lengths and expose each to the same solution for the same measured time, short enough that every cube retains a core of unchanged colour. Cut each cube and measure the depth of the colour change from a face. Divide depth by time for a mean boundary movement rate. Keep solution concentration, temperature, volume and agar composition constant, repeat each size and calculate a mean. The colour boundary is an indirect estimate, and agar has no cell-surface membrane.",
        "teaching": "<ul><li>A fair comparison changes the factor of interest while keeping other relevant conditions controlled.</li><li>Independent repeats allow a mean to be calculated and help reveal variation. Measurements can be used to estimate rates.</li></ul>",
        "next": "sa-explain"
      }
    },
    "ids": [
      "sa-ratio",
      "sa-calc",
      "sa-time",
      "sa-plan",
      "sa-explain",
      "sa-shrew",
      "sa-rate",
      "sa-evaluate"
    ],
    "previousTask": {
      "sa-calc": "sa-ratio",
      "sa-time": "sa-calc",
      "sa-plan": "sa-time",
      "sa-explain": "sa-plan",
      "sa-shrew": "sa-explain",
      "sa-rate": "sa-shrew",
      "sa-evaluate": "sa-rate"
    }
  }
};
