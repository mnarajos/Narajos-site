/* Using evidence (F171): problem sets and mark scheme for the shared
   Independent Practice component (/assets/independent-practice.js).
   All people and results are invented for practice.
   scripts/check-human-practice.mjs recalculates every set. */
(function () {
  'use strict';
  var SETS = {
  "A": {
    "n": "18",
    "t": "40",
    "pc": "45",
    "sn": "200",
    "sc": "18",
    "sr": "9",
    "an": "400",
    "ac": "20",
    "ar": "5",
    "s0": "7",
    "s1": "6",
    "s2": "8",
    "s3": "7",
    "sum": "28",
    "mean": "7",
    "wrong": "5.6"
  },
  "B": {
    "n": "21",
    "t": "60",
    "pc": "35",
    "sn": "250",
    "sc": "30",
    "sr": "12",
    "an": "500",
    "ac": "35",
    "ar": "7",
    "s0": "6",
    "s1": "5",
    "s2": "7",
    "s3": "6",
    "sum": "24",
    "mean": "6",
    "wrong": "4.8"
  },
  "C": {
    "n": "16",
    "t": "50",
    "pc": "32",
    "sn": "200",
    "sc": "22",
    "sr": "11",
    "an": "400",
    "ac": "24",
    "ar": "6",
    "s0": "8",
    "s1": "7",
    "s2": "9",
    "s3": "8",
    "sum": "32",
    "mean": "8",
    "wrong": "6.4"
  }
};
  window.NARAJOS_IP = {
    id: 'human-biology/using-evidence',
    title: 'Using evidence',
    course: 'OCR Level 3 Human Biology · F171',
    time: 'about 45 to 60 minutes. You can do Section 6 on another day.',
    materials: 'your exercise book, your usual writing pen, another colour pen for marking, for example purple, and a calculator.',
    printExtras: true,
    problemSets: ['A', 'B', 'C'],
    derive: function (set) { return Object.assign({}, SETS[set]); },
    learn: {"href": "/human-biology/#catchup/f171/5.2", "label": "Learn: study designs"},
    back: { href: '/human-biology/#challenge/f171', label: 'Return to Health and disease' },
    questions: [
 {
  "n": 1,
  "model": [
   "**1a:** The comments are **qualitative**. The numbers of hours are **quantitative**.",
   "**1b:** ⟦{n}|{t}⟧ × 100% = **{pc}%**",
   "**1c:** It does **not show why** they stopped."
  ],
  "parts": [
   {
    "id": "1a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.2.method",
     "label": "Learn: choosing a research method"
    },
    "points": [
     "Comments: qualitative",
     "Hours: quantitative"
    ]
   },
   {
    "id": "1b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.2.method",
     "label": "Learn: choosing a research method"
    },
    "points": [
     {
      "short": "{n} ÷ {t} × 100%",
      "small": "Also tick this for a correct answer with no working."
     },
     "{pc} (%)"
    ]
   },
   {
    "id": "1c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.2.method",
     "label": "Learn: choosing a research method"
    },
    "points": [
     "Does not show why the patients stopped using the mask"
    ]
   }
  ]
 },
 {
  "n": 2,
  "model": [
   "**2a:** Sitting: ⟦{sc}|{sn}⟧ × 100% = **{sr}%**. Active: ⟦{ac}|{an}⟧ × 100% = **{ar}%**.",
   "**2b:** The active group had **twice as many people**. The **percentage** who developed diabetes was **lower** in the active group.",
   "**2c:** The groups may **differ in other ways**, such as diet or age. This study shows **an association, not a cause**."
  ],
  "parts": [
   {
    "id": "2a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.2",
     "label": "Learn: study designs"
    },
    "points": [
     "Sitting: {sr} (%)",
     "Active: {ar} (%)"
    ]
   },
   {
    "id": "2b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.2",
     "label": "Learn: study designs"
    },
    "points": [
     "The active group had more people to start with",
     "The percentage was lower in the active group ({ar}% and {sr}%)"
    ]
   },
   {
    "id": "2c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.2",
     "label": "Learn: study designs"
    },
    "points": [
     "The groups may differ in other ways, such as diet, age or family history",
     "So the study shows an association (or correlation), not a cause"
    ]
   }
  ]
 },
 {
  "n": 3,
  "model": [
   "**3a:** The control group shows what happens **without the new medicine**. The scientists can then tell if a change was **caused by the medicine**.",
   "**3b:** It **looks like the real medicine** but has **no drug in it**.",
   "**3c:** It makes the two groups **similar**, so the **comparison is fair**.",
   "**3d:** For example, there are **only 12 patients**, so **one unusual result has a large effect**."
  ],
  "parts": [
   {
    "id": "3a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.2.trials",
     "label": "Learn: fair clinical trials"
    },
    "points": [
     "Shows what happens without the new medicine",
     "So the scientists can tell if the medicine caused the change"
    ]
   },
   {
    "id": "3b",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.2.trials",
     "label": "Learn: fair clinical trials"
    },
    "points": [
     "Looks like the medicine but has no drug in it"
    ]
   },
   {
    "id": "3c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.2.trials",
     "label": "Learn: fair clinical trials"
    },
    "points": [
     "Makes the groups similar",
     "So the comparison is fair"
    ]
   },
   {
    "id": "3d",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.2.trials",
     "label": "Learn: fair clinical trials"
    },
    "points": [
     "Names a weakness: only 12 patients, only one clinic, or only one week",
     "Explains it: one unusual result has a large effect, the patients may not represent all patients, or later effects may be missed"
    ]
   }
  ]
 },
 {
  "n": 4,
  "model": [
   "**4a:** {s0} + {s1} + {s2} + {s3} = {sum}. ⟦{sum}|4⟧ = **{mean} hours**",
   "**4b:** The missing value is **unknown, not zero**. Using 0 makes the mean **too low**.",
   "**4c:** The watch may be **inaccurate**, and the patient may **not wear it** every night."
  ],
  "parts": [
   {
    "id": "4a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/a5",
     "label": "Learn: where health data comes from"
    },
    "points": [
     {
      "short": "{sum} ÷ 4",
      "small": "Also tick this for a correct answer with no working."
     },
     {
      "short": "{mean} (hours)",
      "small": "Reject: {wrong}. That counts the missing night as zero."
     }
    ]
   },
   {
    "id": "4b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/a5",
     "label": "Learn: where health data comes from"
    },
    "points": [
     "A missing value is unknown, not zero",
     "Using 0 makes the mean too low"
    ]
   },
   {
    "id": "4c",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/a5",
     "label": "Learn: where health data comes from"
    },
    "points": [
     "The device may be inaccurate",
     "The patient may not wear it (or may forget to charge it)"
    ]
   }
  ]
 },
 {
  "n": 5,
  "model": [
   "**5a:** The disease is **rare** and the village is **small**, so the **age, village and disease together** could still show who the person is.",
   "**5b:** It could share the **number of patients in a larger area**. This **does not identify anyone**.",
   "**5c:** The **Data Protection Act 2018** or **UK GDPR**",
   "**5d:** Test results are **confidential**, and the friend **has no need to know** them."
  ],
  "parts": [
   {
    "id": "5a",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.3",
     "label": "Learn: confidentiality"
    },
    "points": [
     "The disease is rare or the village is small",
     "So the other details together could still identify a person"
    ]
   },
   {
    "id": "5b",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.3",
     "label": "Learn: confidentiality"
    },
    "points": [
     "Share a total number for a larger area or group (or share fewer details)",
     "So no one can be identified"
    ]
   },
   {
    "id": "5c",
    "marks": 1,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.3",
     "label": "Learn: confidentiality"
    },
    "points": [
     "Data Protection Act (2018) or (UK) GDPR"
    ]
   },
   {
    "id": "5d",
    "marks": 2,
    "learn": {
     "href": "/human-biology/#catchup/f171/5.3",
     "label": "Learn: confidentiality"
    },
    "points": [
     "Health information is confidential",
     "The friend has no need to know it (or the patient has not agreed)"
    ]
   }
  ]
 },
{
 "n": 6,
 "model": [
  "In the walking group, mean systolic pressure **fell by 10 mmHg**, from 148 to 138. In the control group it **fell by only 2 mmHg**. Both groups started at almost the same value, so this is a useful comparison.",
  "This suggests that walking **helps to lower blood pressure**, which reduces the risk of heart disease.",
  "However, the evidence is weaker because **12 people left** the walking group. They may be the people it did not help.",
  "People also **chose their own group**, so the groups may be different **in other ways, such as diet**. The study was **small and short**.",
  "So the results **support the programme**, but they **do not prove** that walking caused the change."
 ],
 "parts": [
  {
   "id": "6",
   "marks": 6,
   "levels": true,
   "ask": "“Analyse” means use the numbers, say what they suggest, then say how sure you can be.",
   "learn": {
    "href": "/human-biology/#catchup/f171/5.2.trials",
    "label": "Learn: fair clinical trials"
   },
   "points": [
    "Walking group: mean systolic pressure fell by 10 mmHg, from 148 to 138",
    "Control group: it fell by only 2 mmHg, from 147 to 145",
    "The groups started with almost the same blood pressure, so the comparison is useful",
    "This suggests that walking helps to lower blood pressure",
    "Lower blood pressure reduces the risk of disease of the heart and blood vessels",
    "12 people left the walking group, and they may be the people it did not help",
    "People chose their group, so the groups may differ in other ways, such as diet or motivation",
    "The study was small and lasted only eight weeks, so it does not show long-term effects",
    "So the results support the programme, but do not prove that walking caused the change"
   ]
  }
 ]
}
]
  };
})();
