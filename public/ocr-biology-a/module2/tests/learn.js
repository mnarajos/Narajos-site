/* What this Learn page teaches: sections, question cards and take home messages.
   Shown by /ocr-biology-a/lesson-checks.js and checked by scripts/check-ocr-lesson-checks.mjs. */
window.OcrLearn = {
  "big": {
    "ask": "How could you show that a drink contains sugar without tasting it?",
    "model": "Heat a sample of the drink with Benedict’s reagent. A green, yellow, orange or brick-red precipitate shows that it contains a reducing sugar. If it stays blue, heat a new sample with dilute hydrochloric acid, neutralise it, and heat it with Benedict’s reagent again. A precipitate now shows that the drink contains a non-reducing sugar, such as sucrose."
  },
  "takeHome": [
    "Reducing sugars give a green to brick-red precipitate when heated with Benedict’s reagent.",
    "For a non-reducing sugar, first hydrolyse a new sample with dilute hydrochloric acid and heat. Neutralise it, then repeat Benedict’s test.",
    "Starch turns iodine solution blue-black. Protein turns biuret reagent purple. Lipid gives a white emulsion with ethanol and water.",
    "To estimate a concentration, compare the absorbance of the sample with a calibration curve made from known concentrations."
  ],
  "sections": [
    {
      "title": "Reducing sugars",
      "text": [
        "All monosaccharides, and some disaccharides such as maltose and lactose, are <b>reducing sugars</b>.",
        "Add <b>Benedict’s reagent</b> to the sample and heat it in a water bath. If a reducing sugar is present, a precipitate forms. The colour changes from blue to green, yellow, orange and then <b>brick-red</b> as the concentration increases."
      ],
      "photo": {
        "src": "/assets/contributed-photos/benedicts-glucose-series-0-to-10.webp",
        "width": 750,
        "height": 620,
        "alt": "Six test tubes labelled 0 to 10. The liquid changes from blue in tube 0, through green, to dark olive in tube 10.",
        "caption": "Benedict’s test on glucose solutions. The concentration of glucose increases from left to right.",
        "credit": "Photograph: Mr R. Meade"
      },
      "question": {
        "ask": "A sample stays blue after it is heated with Benedict’s reagent. What can you conclude?",
        "hint": "Which sugars does this test detect?",
        "why": "Benedict’s reagent detects reducing sugars only. The sample could still contain a non-reducing sugar.",
        "options": [
          {
            "text": "No reducing sugar was detected in the sample",
            "right": true
          },
          {
            "text": "There is no sugar of any kind in the sample",
            "why": "Sucrose is a sugar, but it is not a reducing sugar, so it would also stay blue."
          },
          {
            "text": "The sample contains a high concentration of glucose",
            "why": "A high concentration of glucose would give a brick-red precipitate."
          },
          {
            "text": "The sample contains starch, but it has no sugar",
            "why": "Benedict’s reagent does not test for starch. Iodine solution does."
          }
        ]
      }
    },
    {
      "title": "Non-reducing sugars",
      "text": [
        "<b>Sucrose</b> is a non-reducing sugar, so it stays blue in Benedict’s test.",
        "Take a <b>new sample</b> and heat it with dilute <b>hydrochloric acid</b>. This hydrolyses the glycosidic bond, which releases glucose and fructose. <b>Neutralise</b> the acid with sodium hydrogencarbonate, then heat with Benedict’s reagent again. A precipitate now shows that a non-reducing sugar was present."
      ],
      "figure": "Testing for reducing and non-reducing sugars",
      "question": {
        "ask": "Why is sodium hydrogencarbonate added before Benedict’s reagent is used again?",
        "hint": "What was added to the sample just before this step?",
        "why": "Benedict’s reagent does not work in acidic conditions.",
        "options": [
          {
            "text": "To neutralise the acid, so that the test works",
            "right": true
          },
          {
            "text": "To hydrolyse the bond between the two sugars",
            "why": "The acid does this. Sodium hydrogencarbonate is added afterwards."
          },
          {
            "text": "To turn the glucose back into sucrose",
            "why": "This would be the opposite of what is needed."
          },
          {
            "text": "To give the brick-red colour of the precipitate",
            "why": "The colour comes from the reaction of Benedict’s reagent with reducing sugar."
          }
        ]
      },
      "caption": "Do the second test on a new sample, only if the first one stays blue."
    },
    {
      "title": "Starch, protein and lipid",
      "text": [
        "<b>Starch:</b> add iodine solution. It changes from orange-brown to <b>blue-black</b>.",
        "<b>Protein:</b> add biuret reagent. It changes from blue to <b>purple</b>.",
        "<b>Lipid:</b> shake the sample with ethanol, then pour it into water. A <b>white emulsion</b> forms."
      ],
      "photo": {
        "src": "/assets/contributed-photos/food-tests-four-positive-results.webp",
        "width": 960,
        "height": 720,
        "alt": "Four test tubes in a rack. From left to right the contents are blue-black, orange-yellow, purple and cloudy white.",
        "caption": "Positive results. From left to right: starch, reducing sugar, protein and lipid.",
        "credit": "Photograph: Mr R. Meade"
      },
      "question": {
        "ask": "A food turns biuret reagent purple and gives a white emulsion. It does not change iodine solution. What does it contain?",
        "hint": "Match each result to one test.",
        "why": "Purple shows protein, and the emulsion shows lipid. Starch was not detected.",
        "options": [
          {
            "text": "Protein and lipid",
            "right": true
          },
          {
            "text": "Protein and starch",
            "why": "Iodine solution did not change, so starch was not detected."
          },
          {
            "text": "Lipid and starch",
            "why": "Iodine solution did not change, and the purple colour shows protein."
          },
          {
            "text": "Protein only",
            "why": "The white emulsion shows that lipid is present too."
          }
        ]
      }
    },
    {
      "title": "How much glucose?",
      "text": [
        "A <b>colorimeter</b> measures how much light a solution absorbs. This gives a number, instead of a colour that you have to judge.",
        "Dilute a stock solution to make several <b>known</b> glucose concentrations, and measure the absorbance of each. Plot a <b>calibration curve</b> of absorbance against concentration. Then measure the unknown sample in the same way. Read across from its absorbance to the line, and down to the concentration."
      ],
      "figure": "Reading a glucose calibration curve",
      "question": {
        "ask": "The absorbance of a sample is higher than any point on the calibration curve. What should the student do?",
        "hint": "The curve can be trusted only between the points that were measured.",
        "why": "The diluted sample can fall within the range of the curve. Multiply the result by the dilution factor.",
        "options": [
          {
            "text": "Dilute the sample and measure it again",
            "right": true
          },
          {
            "text": "Extend the line until it reaches the reading",
            "why": "The line may not stay straight beyond the measured points."
          },
          {
            "text": "Use the highest known concentration as the answer",
            "why": "The sample is more concentrated than this, so the answer would be too low."
          },
          {
            "text": "Make the sample more concentrated and repeat",
            "why": "This would move the reading even further from the curve."
          }
        ]
      },
      "caption": "Read across from the absorbance to the line, then down to the concentration."
    },
    {
      "title": "Test strips and biosensors",
      "text": [
        "<b>Test strips</b> contain reagents that change colour with one substance. Compare the colour with a chart.",
        "A <b>biosensor</b> has two parts. A biological part, such as an enzyme, reacts with the substance. A <b>transducer</b> then converts the reaction into a signal, such as an electrical current, which gives a reading. Blood glucose meters work in this way."
      ],
      "question": {
        "ask": "What is the job of the enzyme in a glucose biosensor?",
        "hint": "Think about the active site of an enzyme.",
        "why": "The active site is specific, so other sugars do not affect the reading.",
        "options": [
          {
            "text": "It reacts with glucose only",
            "right": true
          },
          {
            "text": "It shows the reading on the screen",
            "why": "The display does this, using the signal from the transducer."
          },
          {
            "text": "It converts the reaction into a current",
            "why": "This is the job of the transducer."
          },
          {
            "text": "It turns brick-red when glucose is present",
            "why": "This describes Benedict’s test."
          }
        ]
      }
    }
  ]
};
