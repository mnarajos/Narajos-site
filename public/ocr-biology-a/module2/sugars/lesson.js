/* OCR Biology A: hidden working copy; scientific review is in progress. */
window.OcrSugarsCopy = {
  "concept": {
    "id": "sugars",
    "title": "Monosaccharides and disaccharides",
    "spec": "OCR H420 2.1.2(d,e)",
    "needs": [
      "monopoly"
    ],
    "key": [
      "A <b>monosaccharide</b> is a single sugar unit that can contribute to larger carbohydrates. Common examples are glucose, galactose, and fructose.",
      "Two monosaccharides can join through condensation, creating a <b>glycosidic bond</b> and releasing water.",
      "<b>Maltose</b> contains two α-glucose units; <b>sucrose</b> contains glucose and fructose; <b>lactose</b> contains glucose and galactose.",
      "D-glucose can form two cyclic isomers, <b>α-glucose</b> and <b>β-glucose</b>. In the standard orientation, the OH group on carbon 1 is below the ring in α and above it in β.",
      "A <b>hexose</b> monosaccharide contains six carbon atoms; glucose is a hexose. A <b>pentose</b> monosaccharide contains five carbon atoms; ribose is a pentose (C₅H₁₀O₅) found in RNA and ATP.",
      "Ribose can be represented as an open chain of five carbon atoms, with the structure shown below. Ribose can also form a ring.",
      "Hydrolysis uses water to break a glycosidic bond. For example, lactose is hydrolysed into glucose and galactose.",
      "Glucose is soluble in water, so it can be transported in aqueous solutions such as blood plasma. Cells use glucose as a respiratory substrate to transfer energy for ATP synthesis. Dissolved glucose contributes to the water potential of a solution."
    ],
    "gate": "Starch and glycogen contain α-glucose; cellulose contains β-glucose.",
    "st": 1,
    "qs": []
  },
  "takeHome": [
    "Monosaccharides join by condensation to form disaccharides with glycosidic bonds.",
    "Maltose contains two α-glucose units; sucrose contains glucose and fructose; lactose contains glucose and galactose.",
    "α- and β-glucose differ in the position of the OH group on carbon 1.",
    "Hydrolysis uses water to break glycosidic bonds."
  ],
  "challenge": {
    "teaching": "<p>Monosaccharides include glucose, galactose and fructose. Two monosaccharides join by condensation, forming a glycosidic bond and releasing water. Maltose = glucose + glucose; sucrose = glucose + fructose; lactose = glucose + galactose. In the standard orientation, α-glucose and β-glucose differ in the position of the OH on carbon 1: below the ring in α, above it in β.</p>",
    "tasks": {
      "su-lactose": {
        "route": "challenge",
        "title": "Milk sugar",
        "intro": "<p>Lactose is the sugar in milk.</p>",
        "prompt": "Which two monosaccharides make lactose?",
        "kind": "choice",
        "choices": [
          [
            "gal",
            "Glucose and galactose"
          ],
          [
            "fru",
            "Glucose and fructose"
          ],
          [
            "glu",
            "Glucose and glucose"
          ],
          [
            "frugal",
            "Fructose and galactose"
          ]
        ],
        "answer": "gal",
        "hints": [
          "Maltose contains two glucose units; sucrose contains glucose and fructose units."
        ],
        "correct": "Lactose contains glucose and galactose units.",
        "retry": "Sucrose contains fructose; maltose contains two glucose.",
        "model": "Glucose and galactose.",
        "teaching": "<ul><li>A disaccharide contains two monosaccharide units joined together.</li><li>Different disaccharides can share a monosaccharide but have a different partner.</li></ul>",
        "next": "su-isomer"
      },
      "su-isomer": {
        "route": "challenge",
        "title": "α or β?",
        "intro": "<figure class=\"osm-figure lesson-challenge-figure\" style=\"margin:1rem 0;width:100%;max-width:18rem\"><div style=\"background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem\"><svg viewBox=\"0 0 260 240\" role=\"img\" aria-labelledby=\"su-fig-t\" style=\"display:block;width:100%;height:auto\" font-family=\"inherit\"><title id=\"su-fig-t\">Ring structure of a glucose molecule. Carbon 1 is on the right of the ring, next to the oxygen. On carbon 1, the OH group is drawn above the ring and the H below it.</title><path d=\"M99 80L161 80M176 87L199 113M200 128L175 172M161 180L99 180M85 172L60 128M61 113L84 87\" stroke=\"#555\" stroke-width=\"2\" fill=\"none\"/><text x=\"90\" y=\"85\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">C</text><text x=\"170\" y=\"85\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">O</text><text x=\"205\" y=\"125\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">C</text><text x=\"170\" y=\"185\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">C</text><text x=\"90\" y=\"185\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">C</text><text x=\"55\" y=\"125\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">C</text><path d=\"M205 109V89M205 127V147\" stroke=\"#555\" stroke-width=\"2\"/><text x=\"205\" y=\"85\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">OH</text><text x=\"205\" y=\"163\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">H</text><path d=\"M170 169V157M170 187V207\" stroke=\"#555\" stroke-width=\"2\"/><text x=\"170\" y=\"153\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">H</text><text x=\"170\" y=\"223\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">OH</text><path d=\"M90 169V157M90 187V207\" stroke=\"#555\" stroke-width=\"2\"/><text x=\"90\" y=\"153\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">OH</text><text x=\"90\" y=\"223\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">H</text><path d=\"M55 109V89M55 127V147\" stroke=\"#555\" stroke-width=\"2\"/><text x=\"55\" y=\"85\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">H</text><text x=\"55\" y=\"163\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">OH</text><path d=\"M90 69V50M90 87V104\" stroke=\"#555\" stroke-width=\"2\"/><text x=\"90\" y=\"45\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">CH₂OH</text><text x=\"90\" y=\"118\" font-size=\"14\" text-anchor=\"middle\" fill=\"#000\">H</text><text x=\"218\" y=\"136\" font-size=\"14\" text-anchor=\"start\" fill=\"#000\">1</text></svg></div></figure><p>The diagram shows one isomer of glucose.</p>",
        "prompt": "Which isomer is shown?",
        "kind": "choice",
        "choices": [
          [
            "beta",
            "β-glucose"
          ],
          [
            "alpha",
            "α-glucose"
          ],
          [
            "fru",
            "Fructose"
          ],
          [
            "gal",
            "Galactose"
          ]
        ],
        "answer": "beta",
        "hints": [
          "Look at carbon 1. In this orientation, α-glucose has the OH on carbon 1 below the ring."
        ],
        "correct": "In this orientation, the OH on carbon 1 is above the ring, so this is β-glucose.",
        "retry": "In this orientation, α has the OH below the ring.",
        "model": "β-glucose.",
        "teaching": "<ul><li>Isomers have the same molecular formula but differ in how their atoms are arranged.</li><li>Compare the position of the relevant groups using the same orientation of the ring.</li></ul>",
        "next": "su-bond"
      },
      "su-bond": {
        "route": "challenge",
        "title": "Making sucrose",
        "intro": "<p>Sucrose contains glucose and fructose units.</p>",
        "prompt": "Which type of reaction joins the monosaccharides, and which bond forms?",
        "kind": "choice",
        "choices": [
          [
            "cond",
            "Condensation; a glycosidic bond"
          ],
          [
            "hyd",
            "Hydrolysis; a glycosidic bond"
          ],
          [
            "pep",
            "Condensation; a peptide bond"
          ],
          [
            "est",
            "Condensation; an ester bond"
          ]
        ],
        "answer": "cond",
        "hints": [
          "Two monosaccharides join, releasing water."
        ],
        "correct": "Condensation joins the monosaccharides with a glycosidic bond, releasing water.",
        "retry": "Peptide bonds join amino acids; ester bonds form in lipids.",
        "model": "Condensation; glycosidic bond.",
        "teaching": "<ul><li>Hydrolysis uses water to break a covalent bond.</li><li>To identify a linkage, first identify the types of molecules on either side of it.</li></ul>",
        "next": "su-formula"
      },
      "su-formula": {
        "route": "challenge",
        "title": "Formula of a disaccharide",
        "intro": "<p>Glucose and fructose both have the formula C₆H₁₂O₆.</p>",
        "prompt": "How many hydrogen atoms does one molecule of sucrose contain?",
        "kind": "number",
        "answer": 22,
        "tolerance": 0,
        "unitLabel": "atoms",
        "hints": [
          "Add the two monosaccharides, then remove H₂O."
        ],
        "correct": "2 × 12 = 24 hydrogen atoms; condensation releases H₂O, removing 2. Sucrose is C₁₂H₂₂O₁₁.",
        "retry": "Water (H₂O) is released when the glycosidic bond forms.",
        "model": "22 (C₁₂H₂₂O₁₁).",
        "teaching": "<ul><li>A molecular formula records how many atoms of each element are present.</li><li>When water is removed, subtract two hydrogen atoms and one oxygen atom for each water molecule lost.</li></ul>",
        "next": "su-lactase"
      },
      "su-lactase": {
        "route": "challenge",
        "title": "Lactose-free milk",
        "intro": "<p>Lactose-free milk is made by adding the enzyme lactase, which hydrolyses lactose.</p>",
        "prompt": "Explain why lactose-free milk tastes sweeter than ordinary milk, even though no sugar is added. (2 marks)",
        "kind": "written",
        "hints": [
          "Which monosaccharides form, and how sweet is glucose compared with lactose?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>Lactase hydrolyses lactose into glucose and galactose.</li><li>Glucose tastes sweeter than lactose.</li></ul>",
        "model": "Lactase hydrolyses each lactose molecule into glucose and galactose. Glucose tastes sweeter than lactose, so the milk can taste sweeter without any sugar being added.",
        "teaching": "<ul><li>Enzymes can split molecules already present in a food without adding a new ingredient.</li><li>Different sugars can be perceived as having different degrees of sweetness.</li></ul>",
        "next": "su-percent"
      },
      "su-percent": {
        "route": "challenge",
        "title": "How much was hydrolysed?",
        "intro": "<p>A carton of ordinary milk contains 4.8 g of lactose per 100 cm³. After treatment with lactase, it contains 0.1 g per 100 cm³.</p>",
        "prompt": "Calculate the percentage of lactose hydrolysed. Give your answer to one decimal place.",
        "kind": "number",
        "answer": 97.9,
        "tolerance": 0.05,
        "unitLabel": "%",
        "hints": [
          "⟦4.8 − 0.1|4.8⟧ × 100."
        ],
        "correct": "⟦4.8 − 0.1|4.8⟧ × 100% = 97.9%.",
        "retry": "Divide the decrease by the starting value.",
        "model": "97.9%.",
        "teaching": "<ul><li>Percentage change compares the amount of change with the starting amount.</li><li>For example, a fall from 20 to 5 is a change of 15. Fifteen divided by 20, multiplied by 100, gives a 75% decrease.</li></ul>",
        "next": "su-evaluate"
      },
      "su-evaluate": {
        "route": "challenge",
        "title": "Evaluate the label",
        "intro": "<p>A lactose-free milk carton says: “Suitable for people with lactose intolerance. 0.1 g lactose per 100 cm³.” Before treatment, the milk contained 4.8 g lactose per 100 cm³. People with lactose intolerance produce little lactase.</p>",
        "prompt": "A student says: “This milk contains no lactose, so it is completely safe for everyone with lactose intolerance.” Evaluate this statement. (3 marks)",
        "kind": "written",
        "hints": [
          "Is 0.1 g the same as none?"
        ],
        "criteria": "<p>Mark points:</p><ul><li>The milk still contains some lactose (0.1 g per 100 cm³), so “no lactose” is wrong.</li><li>Compared with the starting amount, about 98% has been hydrolysed; the lower lactose content may help some people.</li><li>People differ in how much lactase they make / how much milk they drink, so some may still have symptoms.</li></ul><p>Any three.</p>",
        "model": "The milk still contains 0.1 g lactose per 100 cm³. Compared with the starting amount, about 98% has been hydrolysed. People differ in how much lactose they tolerate and how much they drink, so the figures cannot guarantee no symptoms for everyone.",
        "teaching": "<ul><li>A claim about everyone needs evidence that accounts for variation between individuals.</li><li>Distinguish a quantity per standard volume from the total amount in a portion someone drinks.</li></ul>",
        "next": null
      }
    },
    "ids": [
      "su-lactose",
      "su-isomer",
      "su-bond",
      "su-formula",
      "su-lactase",
      "su-percent",
      "su-evaluate"
    ],
    "previousTask": {
      "su-isomer": "su-lactose",
      "su-bond": "su-isomer",
      "su-formula": "su-bond",
      "su-lactase": "su-formula",
      "su-percent": "su-lactase",
      "su-evaluate": "su-percent"
    }
  }
};
