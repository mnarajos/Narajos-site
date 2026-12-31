/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "Why does clear egg white turn solid and white when you cook it?",
    "model": "Egg white contains globular proteins. At a high temperature, the molecules vibrate more, and the hydrogen and ionic bonds that hold their tertiary structure break. The proteins unfold and are denatured. They then tangle together, which makes the egg white solid and white. An enzyme is also a protein, so it is denatured in the same way."
  },
  "takeHome": [
    "As substrate or enzyme concentration increases, the rate increases until something else becomes limiting.",
    "Up to the optimum temperature, particles have more kinetic energy, so there are more successful collisions.",
    "Above the optimum temperature, or at an extreme pH, bonds in the tertiary structure break. The active site changes shape and the enzyme is denatured.",
    "Q₁₀ shows how many times faster a reaction is when the temperature is 10 °C higher."
  ],
  "sections": [
    {
      "title": "Concentration",
      "text": [
        "More substrate molecules mean more successful collisions with active sites, so more <b>enzyme–substrate complexes</b> form each second. The rate increases.",
        "At a high substrate concentration, all the active sites are occupied. The enzyme is <b>saturated</b>, and the rate levels off. Enzyme concentration is now the limiting factor."
      ],
      "figure": "Substrate concentration and rate",
      "question": {
        "ask": "The graph has levelled off. What would increase the rate now?",
        "hint": "What is limiting the rate at this point?",
        "why": "All the active sites are occupied, so more active sites are needed.",
        "options": [
          {
            "text": "Adding more enzyme",
            "right": true
          },
          {
            "text": "Adding more substrate",
            "why": "The active sites are already full, so extra substrate has to wait."
          },
          {
            "text": "Adding more product",
            "why": "The product is formed by the reaction. It does not speed it up."
          },
          {
            "text": "Removing some enzyme",
            "why": "Fewer active sites would make the rate lower."
          }
        ]
      },
      "caption": "The rate levels off when all the active sites are occupied."
    },
    {
      "title": "Temperature and Q₁₀",
      "text": [
        "As the temperature rises, molecules have more <b>kinetic energy</b>. They collide more often and with more energy, so more enzyme–substrate complexes form.",
        "The <b>temperature coefficient</b>, Q₁₀, compares two rates that are 10 °C apart.",
        "Q₁₀ = ⟦rate at the higher temperature|rate at the lower temperature⟧"
      ],
      "example": [
        "The rate is 3.2 units at 20 °C and 6.7 units at 30 °C.",
        "Q₁₀ = ⟦rate at the higher temperature|rate at the lower temperature⟧",
        "Q₁₀ = ⟦6.7|3.2⟧ = 2.1 (2 significant figures)"
      ],
      "question": {
        "ask": "A reaction has a rate of 4.5 units at 30 °C and 9.9 units at 40 °C. What is its Q₁₀?",
        "hint": "Which rate goes on the top of the fraction?",
        "why": "Q₁₀ = ⟦9.9|4.5⟧ = 2.2. The reaction is 2.2 times as fast at 40 °C.",
        "options": [
          {
            "text": "2.2",
            "right": true
          },
          {
            "text": "0.45",
            "why": "The rates are the wrong way round. Divide the rate at the higher temperature by the rate at the lower temperature."
          },
          {
            "text": "5.4",
            "why": "This is the difference between the rates. Q₁₀ is a ratio."
          },
          {
            "text": "2.2 °C",
            "why": "The number is right, but Q₁₀ is a ratio, so it has no units."
          }
        ]
      }
    },
    {
      "title": "Denaturing",
      "text": [
        "Above the <b>optimum temperature</b>, the enzyme vibrates so much that <b>hydrogen and ionic bonds</b> in its tertiary structure break. The <b>active site changes shape</b>. The substrate is no longer complementary, and the enzyme is <b>denatured</b>.",
        "An extreme <b>pH</b> has the same effect. H<sup>+</sup> and OH<sup>−</sup> ions disrupt these bonds.",
        "pH is a measure of the hydrogen ion concentration.",
        "pH = −log₁₀[H<sup>+</sup>]"
      ],
      "photo": {
        "src": "/assets/catchup-photos/fried-egg-white-set.webp",
        "width": 960,
        "height": 720,
        "alt": "A fried egg in a black pan. The white is solid around a yellow yolk, and part of it is still clear.",
        "caption": "The proteins in the white part have been denatured. The clear part has not cooked yet.",
        "credit": "Photograph: <a href=\"https://commons.wikimedia.org/wiki/File:Fried_egg_cooking_in_a_pan.jpg\">Horacio Cambeiro</a>, <a href=\"https://creativecommons.org/licenses/by-sa/3.0/\">CC BY-SA 3.0</a>"
      },
      "figure": "When an enzyme's shape changes",
      "question": {
        "ask": "An enzyme is heated far above its optimum temperature. Which bonds stay unbroken?",
        "hint": "Is the chain cut, or does it unfold?",
        "why": "Denaturing changes the shape of the protein. The sequence of amino acids does not change.",
        "options": [
          {
            "text": "The peptide bonds in its primary structure",
            "right": true
          },
          {
            "text": "The hydrogen bonds in its tertiary structure",
            "why": "These bonds break, which changes the shape of the active site."
          },
          {
            "text": "The ionic bonds in its tertiary structure",
            "why": "These bonds break, which changes the shape of the active site."
          },
          {
            "text": "All the bonds, because enzymes are not used up",
            "why": "Enzymes are not used up in a reaction, but a high temperature can denature them."
          }
        ]
      },
      "caption": "After denaturing, the substrate no longer fits the active site."
    },
    {
      "title": "Initial rate",
      "text": [
        "In an investigation, substrate is used up as the reaction goes on, so the rate falls. To compare conditions fairly, use the <b>initial rate</b>.",
        "Plot the amount of product against time. Draw a <b>tangent</b> to the curve at time 0. Its gradient is the initial rate."
      ],
      "figure": "Initial rate from a tangent",
      "question": {
        "ask": "Why is the initial rate used to compare two enzyme concentrations?",
        "hint": "What changes in the tube as the reaction goes on?",
        "why": "After the start, substrate is used up at different speeds, so the comparison is no longer fair.",
        "options": [
          {
            "text": "The substrate concentration is still the same in both",
            "right": true
          },
          {
            "text": "The enzyme has been used up later in the reaction",
            "why": "An enzyme is not used up."
          },
          {
            "text": "The reaction is at its slowest at the start",
            "why": "The reaction is usually fastest at the start."
          },
          {
            "text": "The product has already formed at the start",
            "why": "At time 0, no product has formed yet."
          }
        ]
      },
      "caption": "The tangent at time 0 is the dashed line. Its gradient is the initial rate."
    }
  ]
};
