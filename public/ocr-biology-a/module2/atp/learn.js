/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "Why can’t your muscles use the energy in food directly?",
    "model": "Food molecules, such as glucose, contain more energy than a single reaction needs. In respiration, energy from food is used to make ATP. Hydrolysis of ATP releases energy in small amounts, exactly where it is needed. ATP is then remade from ADP and phosphate. This is why ATP is called the universal energy currency."
  },
  "takeHome": [
    "ATP is a nucleotide made of adenine, ribose and three phosphate groups. ADP has two phosphate groups.",
    "Hydrolysis of ATP forms ADP and inorganic phosphate, and releases a small amount of energy for the cell to use.",
    "ATP can transfer a phosphate group to another molecule. This is phosphorylation, and it makes the molecule more reactive.",
    "ATP is remade from ADP and inorganic phosphate by condensation, during respiration and photosynthesis."
  ],
  "sections": [
    {
      "title": "The structure of ATP",
      "text": [
        "ATP is <b>adenosine triphosphate</b>. It is a phosphorylated nucleotide, made of the base <b>adenine</b>, the sugar <b>ribose</b> and <b>three phosphate groups</b>.",
        "ADP, adenosine diphosphate, is the same but has two phosphate groups."
      ],
      "question": {
        "ask": "How does a molecule of ATP differ from an RNA nucleotide that contains adenine?",
        "hint": "Count the phosphate groups in each one.",
        "why": "Both contain adenine and ribose. The RNA nucleotide has one phosphate group and ATP has three.",
        "options": [
          {
            "text": "ATP has two more phosphate groups",
            "right": true
          },
          {
            "text": "ATP has deoxyribose instead of ribose",
            "why": "ATP contains ribose, as RNA does."
          },
          {
            "text": "ATP has uracil instead of adenine",
            "why": "The A in ATP stands for adenosine, which contains adenine."
          },
          {
            "text": "ATP has no nitrogenous base",
            "why": "Adenine is a nitrogenous base."
          }
        ]
      }
    },
    {
      "title": "Hydrolysis of ATP",
      "text": [
        "ATP is hydrolysed to <b>ADP</b> and <b>inorganic phosphate</b> (P<sub>i</sub>). The enzyme is ATP hydrolase, also called ATPase.",
        "The reaction releases a small amount of energy at once. Cells use it for active transport, muscle contraction, and building large molecules such as proteins."
      ],
      "figure": "ATP hydrolysis",
      "question": {
        "ask": "Why is ATP a better immediate source of energy for a reaction than glucose?",
        "hint": "Compare the size of the energy release and the number of steps.",
        "why": "The energy released is a suitable amount for one reaction, so less is wasted as heat. Glucose is broken down in many steps.",
        "options": [
          {
            "text": "It releases a small amount of energy in one step",
            "right": true
          },
          {
            "text": "It releases more energy per molecule than glucose",
            "why": "One molecule of glucose releases far more energy than one molecule of ATP."
          },
          {
            "text": "It can be stored in large amounts for a long time",
            "why": "Cells store very little ATP. They remake it all the time."
          },
          {
            "text": "It creates new energy when its bonds are broken",
            "why": "Energy is never created. It is transferred."
          }
        ]
      },
      "caption": "Water is used to remove the last phosphate group."
    },
    {
      "title": "Phosphorylation",
      "text": [
        "The phosphate group can be transferred from ATP to another molecule. This is <b>phosphorylation</b>.",
        "The phosphorylated molecule is often <b>more reactive</b>, so the next reaction can happen more easily."
      ],
      "question": {
        "ask": "At the start of respiration, phosphate groups from ATP are added to glucose. What effect does this have?",
        "hint": "What is the purpose of phosphorylation?",
        "why": "The phosphorylated glucose can be split more easily in the next reactions.",
        "options": [
          {
            "text": "It makes the glucose more reactive",
            "right": true
          },
          {
            "text": "It turns the glucose into glycogen",
            "why": "Glycogen is formed when many glucose units join together."
          },
          {
            "text": "It turns the ATP into glucose",
            "why": "ATP becomes ADP. It is not turned into a sugar."
          },
          {
            "text": "It stops the glucose from reacting",
            "why": "Phosphorylation usually makes a molecule more reactive."
          }
        ]
      }
    },
    {
      "title": "Remaking ATP",
      "text": [
        "ATP is remade from ADP and P<sub>i</sub> in a <b>condensation</b> reaction, catalysed by <b>ATP synthase</b>. This needs energy, which comes from respiration, or from light in photosynthesis.",
        "The same molecules are used again and again, so a cell needs only a small amount of ATP at any one time."
      ],
      "figure": "ATP, phosphorylation and resynthesis",
      "question": {
        "ask": "What is needed to make ATP from ADP?",
        "hint": "It is the reverse of the hydrolysis of ATP.",
        "why": "A phosphate group is added in a condensation reaction, which releases water and needs energy.",
        "options": [
          {
            "text": "Inorganic phosphate and energy",
            "right": true
          },
          {
            "text": "Inorganic phosphate and water",
            "why": "Water is released in this reaction. It is not needed."
          },
          {
            "text": "Adenine and energy",
            "why": "ADP already contains adenine."
          },
          {
            "text": "Water and energy",
            "why": "This is a condensation reaction, so water is a product."
          }
        ]
      },
      "caption": "ATP is broken down and remade. It can also pass a phosphate group to another compound."
    }
  ]
};
