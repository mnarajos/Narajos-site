/* Diagnosis and monitoring (F171): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All people and results are invented for practice.
   scripts/check-human-practice.mjs recalculates every set. */
(function () {
  'use strict';
  var SETS = {
  "A": {
    "mass": "81",
    "ht": "1.80",
    "h2": "3.24",
    "bmi": "25",
    "pulse": "112",
    "temp": "38.6",
    "ox": "91",
    "tp": "45",
    "fp": "30",
    "fn": "5",
    "tn": "920",
    "cond": "50",
    "pc": "90",
    "med": "129",
    "big": "172",
    "order": "126, 127, 128, 129, 130, 131, 172",
    "b0": "128",
    "b1": "131",
    "b2": "126",
    "b3": "129",
    "b4": "130",
    "b5": "127",
    "b6": "172"
  },
  "B": {
    "mass": "57.8",
    "ht": "1.70",
    "h2": "2.89",
    "bmi": "20",
    "pulse": "118",
    "temp": "38.9",
    "ox": "90",
    "tp": "32",
    "fp": "28",
    "fn": "8",
    "tn": "932",
    "cond": "40",
    "pc": "80",
    "med": "135",
    "big": "181",
    "order": "132, 133, 134, 135, 136, 137, 181",
    "b0": "134",
    "b1": "137",
    "b2": "132",
    "b3": "135",
    "b4": "136",
    "b5": "133",
    "b6": "181"
  },
  "C": {
    "mass": "108.3",
    "ht": "1.90",
    "h2": "3.61",
    "bmi": "30",
    "pulse": "109",
    "temp": "38.4",
    "ox": "92",
    "tp": "57",
    "fp": "40",
    "fn": "3",
    "tn": "900",
    "cond": "60",
    "pc": "95",
    "med": "123",
    "big": "165",
    "order": "120, 121, 122, 123, 124, 125, 165",
    "b0": "122",
    "b1": "125",
    "b2": "120",
    "b3": "124",
    "b4": "121",
    "b5": "123",
    "b6": "165"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/diagnosis-monitoring',
    title: 'Diagnosis and monitoring',
    course: 'OCR Level 3 Human Biology · F171',
    time: 'about 45 to 60 minutes. You can do Section 6 on another day.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: function (set) { return Object.assign({}, SETS[set]); },
    learn: {"href": "/human-biology/#catchup/f171/4.1", "label": "Learn: diagnostic techniques"},
    back: { href: '/human-biology/#challenge/f171', label: 'Return to Health and disease' },
    questions: [
 {
  "n": 1,
  "model": [
   "**1a:** For example, **when the cough began** and **whether he smokes**.",
   "**1b:** Percussion is **tapping** the chest and judging the sound. Auscultation is **listening** to the chest, for example with a stethoscope.",
   "**1c:** A **radiologist**",
   "**1d:** Mr Khan may **feel able to talk** about sensitive things, so the GP gets a **fuller, more honest history**."
  ],
  "parts": [
   {
    "id": "1a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.1",
     "label": "Learn: diagnostic techniques"
    },
    "points": [
     "When the symptoms began",
     "What makes them better or worse",
     "Habits, such as smoking",
     "Illness in the family",
     "Medicines he takes"
    ],
    "any": "any two"
   },
   {
    "id": "1b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.1",
     "label": "Learn: diagnostic techniques"
    },
    "points": [
     "Percussion: taps the body and judges the sound",
     "Auscultation: listens to sounds inside the body"
    ]
   },
   {
    "id": "1c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.1.practitioners",
     "label": "Learn: who does what in a diagnosis"
    },
    "points": [
     {
      "short": "Radiologist",
      "small": "Reject: pathologist. A pathologist studies samples."
     }
    ]
   },
   {
    "id": "1d",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.1.practitioners",
     "label": "Learn: who does what in a diagnosis"
    },
    "points": [
     "He feels more able to talk about sensitive things",
     "So the GP gets a fuller or more honest history"
    ]
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** BMI = ⟦mass|height²⟧ = ⟦{mass}|{ht} × {ht}⟧ = ⟦{mass}|{h2}⟧ = **{bmi} kg/m²**",
   "**2b:** BMI **does not show the difference between fat and muscle**. A person with **a lot of muscle** can have a high BMI and still be healthy.",
   "**2c:** The coat **adds to the mass**, so the BMI is **too high**."
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.1",
     "label": "Learn: diagnostic techniques"
    },
    "points": [
     {
      "short": "{mass} ÷ {h2}",
      "small": "Also tick this for a correct answer with no working."
     },
     {
      "short": "{bmi} (kg/m²)",
      "small": "Reject: dividing by {ht}. Square the height first."
     }
    ]
   },
   {
    "id": "2b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.1",
     "label": "Learn: diagnostic techniques"
    },
    "points": [
     "Does not show the difference between fat and muscle",
     "A person with a lot of muscle can have a high BMI and still be healthy"
    ]
   },
   {
    "id": "2c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.1.goodpractice",
     "label": "Learn: taking a measurement correctly"
    },
    "points": [
     "Coat makes the mass too high",
     "So the BMI is too high"
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** Eve’s oxygen saturation is **{ox}%**, which is **lower than** the normal range of **95 to 100%**.",
   "**3b:** Many illnesses can cause **the same results**, so the doctor needs **another test**, such as a blood test, to find the cause."
  ],
  "parts": [
   {
    "id": "3a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.1.ranges",
     "label": "Learn: comparing with the normal range"
    },
    "points": [
     {
      "short": "Lower than the normal range",
      "small": "Reject: “it is {ox}%” on its own. That does not compare."
     },
     "Gives both numbers: {ox}% and 95 (to 100)%"
    ]
   },
   {
    "id": "3b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.1.ranges",
     "label": "Learn: comparing with the normal range"
    },
    "points": [
     "More than one illness can cause these results",
     "So more tests are needed to find the cause"
    ]
   }
  ]
 },
 {
  "n": 4,
  "model": [
   "**4a:** **{fn}** people. Their screening result was negative, but they had the condition.",
   "**4b:** People with the condition = {tp} + {fn} = {cond}. ⟦{tp}|{cond}⟧ × 100% = **{pc}%**",
   "**4c:** Some positive results are **false positives**. Another test shows **who really has the condition**."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.2.1",
     "label": "Learn: groups requiring monitoring and screening"
    },
    "points": [
     {
      "short": "{fn}",
      "small": "Reject: {fp}. Those are false positives."
     }
    ]
   },
   {
    "id": "4b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.2.1",
     "label": "Learn: groups requiring monitoring and screening"
    },
    "points": [
     {
      "short": "{tp} + {fn} = {cond}",
      "small": "Also tick this for a correct answer with no working."
     },
     "{pc} (%)"
    ]
   },
   {
    "id": "4c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.2.1",
     "label": "Learn: groups requiring monitoring and screening"
    },
    "points": [
     "Some positive results are false (or some of these people do not have the condition)",
     "Another test shows who really has the condition"
    ]
   }
  ]
 },
 {
  "n": 5,
  "model": [
   "**5a:** In order: {order}. The middle value is **{med} mmHg**.",
   "**5b:** One value, {big}, is **much higher than the rest**. It **changes the mean a lot** but hardly changes the median.",
   "**5c:** Advantage: she can take **many readings while she is relaxed**. Disadvantage: she **may use the wrong method**, or forget."
  ],
  "parts": [
   {
    "id": "5a",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.2.1.averages",
     "label": "Learn: which average to use"
    },
    "points": [
     {
      "short": "{med} (mmHg)",
      "small": "Put the values in order first."
     }
    ]
   },
   {
    "id": "5b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.2.1.averages",
     "label": "Learn: which average to use"
    },
    "points": [
     "One value ({big}) is much higher than the others",
     "It changes the mean a lot but hardly changes the median"
    ]
   },
   {
    "id": "5c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/4.2.2.choosing",
     "label": "Learn: choosing a monitoring method"
    },
    "points": [
     "Advantage: many readings, or she is more relaxed at home",
     "Disadvantage: she may forget, or use the wrong method"
    ]
   }
  ]
 },
{
 "n": 6,
 "model": [
  "One advantage of the glucose sensor is that it takes readings **at night**. Omar’s glucose falls too low at night, so the sensor can **warn him before he becomes ill**.",
  "It also takes readings **while he is driving**. A finger-prick test shows **one time only**, so he may miss a low level.",
  "However, the sensor stays on the skin, and plasters make **his skin sore**. If his phone **runs out of battery**, he gets no warning. A finger-prick test **does not need a phone**.",
  "I would recommend **the glucose sensor**, because a low level at night, or when he is driving, is dangerous. He should **charge his phone every night** and keep a finger-prick test **in case the sensor stops working**."
 ],
 "parts": [
  {
   "id": "6",
   "marks": 9,
   "levels": true,
   "ask": "“Discuss” needs both sides. Link each point to a fact about Omar, then finish with a decision.",
   "learn": {
    "href": "/human-biology/#catchup/f171/4.2.2.choosing",
    "label": "Learn: choosing a monitoring method"
   },
   "points": [
    "Sensor, for: it takes readings at night, so it can find a low level while he sleeps",
    "Sensor, for: the warning means that he can eat some sugar before he becomes ill",
    "Sensor, for: many readings show a pattern, so his treatment can be changed",
    "Sensor, for: he cannot test his blood while he drives, but the sensor still takes readings",
    "Sensor, against: it stays on the skin, and plasters make his skin sore",
    "Sensor, against: if his phone has no battery, he gets no readings or warnings",
    "Finger-prick, for: it does not need a phone and nothing stays on his skin",
    "Finger-prick, against: each test shows one time only, so he may miss a low level at night",
    "Finger-prick, against: he has to remember to test, and each test can hurt",
    "Recommendation: gives a clear decision with a reason that fits Omar"
   ]
  }
 ]
}
]
  };
})();
