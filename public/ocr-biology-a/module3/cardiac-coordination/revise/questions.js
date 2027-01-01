window.OcrPrototypeConcepts={};
window.OcrExtraConcepts={
  "heartrate": {
    "id": "heartrate",
    "title": "Myogenic stimulation of the heart",
    "spec": "OCR H420 3.1.2(g,h)",
    "needs": [],
    "key": [
      "Cardiac muscle is <b>myogenic</b>: it contracts without needing nervous stimulation.",
      "The <b>sinoatrial node (SAN)</b> in the wall of the right atrium sends out a wave of electrical activity across the atria, so the atria contract.",
      "A layer of non-conducting tissue stops the wave passing straight to the ventricles. The <b>atrioventricular node (AVN)</b> delays it, so the atria finish contracting first.",
      "The wave passes down the <b>bundle of His</b> and through the <b>Purkyne tissue</b> in the ventricle walls, so the ventricles contract from the apex upwards."
    ],
    "gate": "Each step of the conduction pathway has a purpose: the AVN delay and the bottom-up contraction both make pumping efficient.",
    "st": 2,
    "qs": []
  }
};
window.ALevelAddQuestions("a6",{
  "heartrate": [
    {
      "t": "mcq",
      "tier": "F",
      "warm": true,
      "q": "From GCSE: a group of cells in the heart controls the resting heart rate. What is it called?",
      "opts": [
        "The pacemaker",
        "The valve",
        "The artery",
        "The septum"
      ],
      "a": 0,
      "fb": [
        null,
        "A valve controls the direction of blood flow; it is not a group of heart-rate-controlling cells.",
        "An artery carries blood away from the heart; it is not a group of heart-rate-controlling cells.",
        "The septum separates the left and right sides of the heart; it is not a group of heart-rate-controlling cells."
      ],
      "why": "The natural pacemaker is in the right atrium. At A-level it is called the sinoatrial node (SAN)."
    },
    {
      "t": "tap",
      "tier": "F",
      "mode": "label",
      "fig": "heartConduct",
      "q": "Label the conducting tissue of the heart.",
      "pts": [
        [
          40,
          14
        ],
        [
          72,
          84
        ],
        [
          222,
          150
        ],
        [
          22,
          222
        ]
      ],
      "labels": [
        "sinoatrial node (SAN)",
        "atrioventricular node (AVN)",
        "bundle of His",
        "Purkyne tissue"
      ],
      "why": "SAN in the right atrium wall → AVN → bundle of His down the septum → Purkyne tissue through the ventricle walls.",
      "extra": [
        "coronary artery"
      ]
    },
    {
      "t": "order",
      "tier": "F",
      "q": "Put these in order to describe how a heartbeat starts and spreads.",
      "items": [
        "The SAN sends out a wave of electrical activity",
        "The atria contract",
        "The AVN delays the wave",
        "The wave passes down the bundle of His",
        "Purkyne tissue carries it through the ventricle walls",
        "The ventricles contract from the apex upwards"
      ],
      "why": "SAN → atria → AVN delay → bundle of His → Purkyne tissue → ventricles."
    },
    {
      "t": "mcq",
      "tier": "F",
      "q": "What does myogenic mean?",
      "opts": [
        "It contracts without a nerve impulse",
        "The muscle needs a nerve impulse from the brain before it can contract",
        "The muscle is controlled by hormones only",
        "The muscle cannot fatigue"
      ],
      "a": 0,
      "fb": [
        null,
        "That is neurogenic.",
        "Hormones can change the rate, but are not needed for contraction.",
        "Myogenic is about where the beat starts."
      ],
      "why": "The heartbeat starts in the heart muscle itself, at the SAN."
    },
    {
      "t": "two",
      "tier": "F",
      "q": "Why does the AVN delay the wave of electrical activity?",
      "opts": [
        "So the atria contract first",
        "So the ventricles contract first",
        "So the heart rate is slower overall",
        "So the atria and ventricles contract together"
      ],
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "The ventricles fill with blood first",
        "It gives the SAN time to recover",
        "It stops blood flowing into the aorta",
        "It lets the valves open at the same time"
      ],
      "a2": 0,
      "why": "Atria empty into the ventricles before ventricular systole.",
      "fixed": true
    },
    {
      "t": "two",
      "tier": "F",
      "q": "Why do the ventricles contract from the apex upwards?",
      "opts": [
        "Blood is pushed up into the arteries",
        "Blood is pushed back into the atria",
        "It makes the heart beat faster",
        "The atria pump blood directly into the arteries"
      ],
      "a": 0,
      "q2": "Which is the best reason?",
      "opts2": [
        "The arteries leave from the top",
        "The valves are at the bottom of the ventricles",
        "The Purkyne tissue starts at the top",
        "The atria are below the ventricles"
      ],
      "a2": 0,
      "why": "Like squeezing a tube from the bottom.",
      "fixed": true
    },
    {
      "t": "pick",
      "err": true,
      "tier": "F",
      "q": "A student wrote this about the heart.",
      "text": "The atrioventricular node starts each heartbeat by sending a wave of electrical activity across the atria.",
      "asks": [
        [
          "Tap the word that is wrong.",
          "atrioventricular"
        ]
      ],
      "why": "The sinoatrial node starts each heartbeat. The AVN delays the wave."
    },
    {
      "t": "two",
      "tier": "H",
      "q": "A question asks: “Explain the role of the non-conducting tissue between the atria and ventricles.” (2 marks) Which answer would score more marks?",
      "cards": [
        "It stops the wave passing straight to the ventricles, so it must go through the AVN. This delays ventricular contraction until the atria have emptied.",
        "It makes sure the electrical wave reaches the ventricles at the same time as the atria, so all four chambers contract together and pump blood efficiently."
      ],
      "opts": [
        "Answer A",
        "Answer B",
        "They would score the same",
        "Neither answer explains the role"
      ],
      "fixed": true,
      "a": 0,
      "q2": "What is the best reason?",
      "opts2": [
        "B has atria and ventricles contracting together – the wrong idea",
        "B does not mention electrical activity",
        "A names the AVN, and naming a structure is always worth a mark",
        "B is longer, so it gives the examiner more to credit"
      ],
      "a2": 0,
      "why": "Non-conducting tissue stops the wave passing straight to the ventricles. The AVN delays the wave before it reaches them.",
      "hint": "Mark each answer against what the question asks for. Look for correct key terms used in the right way, and for points that are linked together."
    },
    {
      "t": "pairs",
      "tier": "H",
      "q": "Match each term to its meaning.",
      "pairs": [
        [
          "SAN",
          "Sinoatrial node"
        ],
        [
          "AVN",
          "Atrioventricular node"
        ],
        [
          "Myogenic",
          "Contraction starts in the heart muscle itself"
        ],
        [
          "Purkyne tissue",
          "Carries impulses through the walls of the ventricles"
        ],
        [
          "Bundle of His",
          "Carries impulses from the AVN down the septum"
        ]
      ],
      "decoys": [
        "Atrioventricular nerve",
        "Contraction starts with an impulse from the brain"
      ],
      "why": "The heartbeat starts at the SAN without nervous input. The brain (medulla) only changes the rate of the SAN."
    },
    {
      "t": "pick",
      "err": true,
      "tier": "H",
      "q": "A student wrote this about the heartbeat. Tap the word that is wrong.",
      "text": "The SAN sends a wave of electrical activity across the atria. The Purkyne tissue then delays the impulse before it passes to the ventricles.",
      "asks": [
        [
          "Tap the word that is wrong.",
          "Purkyne"
        ]
      ],
      "why": "The AVN delays the wave; Purkyne tissue conducts it through the ventricular walls. The delay lets the atria finish contracting before the ventricles contract."
    },
    {
      "t": "mcq",
      "tier": "H",
      "q": "Why is the short delay at the AVN important?",
      "opts": [
        "The atria finish contracting before the ventricles contract",
        "The ventricles finish contracting before the atria contract",
        "The SAN has time to receive impulses from the medulla",
        "The blood has time to be oxygenated in the lungs"
      ],
      "a": 0,
      "fb": [
        null,
        "The atria contract first.",
        "The delay is within one heartbeat, not about control of rate.",
        "Oxygenation happens in the lungs, at a different time scale."
      ],
      "why": "The delay gives the ventricles time to fill. The impulse travels down the bundle of His, and the ventricles contract from the apex upwards."
    },
    {
      "t": "short",
      "tier": "H",
      "q": "Explain the importance of the short delay at the atrioventricular node.",
      "marks": [
        "The wave of electrical activity reaches the ventricles only after the atria have contracted",
        "So the atria empty and the ventricles fill before the ventricles contract"
      ],
      "why": "Link the delay to the order of contraction, then to filling."
    },
    {
      "t": "mcq",
      "q": "Which part of an ECG trace represents atrial depolarisation?",
      "opts": [
        "P wave",
        "QRS complex",
        "T wave",
        "The interval after the T wave"
      ],
      "a": 0,
      "fb": [
        null,
        "The QRS complex represents ventricular depolarisation.",
        "The T wave represents ventricular repolarisation.",
        "An interval is a length of time between electrical events."
      ],
      "why": "The P wave represents atrial depolarisation."
    },
    {
      "t": "mcq",
      "q": "Which electrical event is represented by the QRS complex?",
      "opts": [
        "Ventricular depolarisation",
        "Atrial depolarisation",
        "Ventricular repolarisation",
        "Closure of the semilunar valves"
      ],
      "a": 0,
      "fb": [
        null,
        "Atrial depolarisation produces the P wave.",
        "Ventricular repolarisation produces the T wave.",
        "The ECG shows electrical activity; valve closure is a mechanical event."
      ],
      "why": "The QRS complex represents ventricular depolarisation."
    },
    {
      "t": "mcq",
      "q": "What does the T wave represent?",
      "opts": [
        "Ventricular repolarisation",
        "Atrial depolarisation",
        "Ventricular depolarisation",
        "Blood entering the aorta"
      ],
      "a": 0,
      "fb": [
        null,
        "Atrial depolarisation produces the P wave.",
        "Ventricular depolarisation produces the QRS complex.",
        "Blood flow is a mechanical event, rather than the electrical event shown by this wave."
      ],
      "why": "The T wave represents ventricular repolarisation."
    },
    {
      "t": "mcq",
      "q": "Each trace shows 3 seconds from an adult at rest. A typical resting rate is 60–100 beats per minute. Which term describes the observed heart rate?",
      "fig": "photo:ecg-bradycardia",
      "opts": [
        "Bradycardia",
        "Tachycardia",
        "Ectopic heartbeat",
        "Atrial fibrillation"
      ],
      "a": 0,
      "fb": [
        null,
        "Tachycardia describes a faster heart rate.",
        "An ectopic heartbeat is an extra or early beat arising outside the sinoatrial node.",
        "Atrial fibrillation involves uncoordinated atrial activity."
      ],
      "why": "Bradycardia describes a slower heart rate."
    },
    {
      "t": "mcq",
      "q": "Each trace shows 3 seconds from an adult at rest. A typical resting rate is 60–100 beats per minute. Which term describes the observed heart rate?",
      "fig": "photo:ecg-tachycardia",
      "opts": [
        "Tachycardia",
        "Bradycardia",
        "Ectopic heartbeat",
        "Atrial fibrillation"
      ],
      "a": 0,
      "fb": [
        null,
        "Bradycardia describes a slower heart rate.",
        "An ectopic heartbeat is an extra or early beat arising outside the sinoatrial node.",
        "Atrial fibrillation involves uncoordinated atrial activity."
      ],
      "why": "Tachycardia describes a faster heart rate."
    },
    {
      "t": "mcq",
      "q": "Which term could describe the unexpected beat in the observed trace?",
      "fig": "photo:ecg-ectopic",
      "opts": [
        "Ectopic heartbeat",
        "Bradycardia",
        "Tachycardia",
        "Atrial fibrillation"
      ],
      "a": 0,
      "fb": [
        null,
        "Bradycardia describes a slower heart rate.",
        "Tachycardia describes a faster heart rate.",
        "Atrial fibrillation involves uncoordinated atrial activity."
      ],
      "why": "An ectopic heartbeat can occur earlier than expected."
    },
    {
      "t": "mcq",
      "q": "Which condition could the observed trace suggest?",
      "fig": "photo:ecg-atrial-fibrillation",
      "opts": [
        "Atrial fibrillation",
        "Bradycardia",
        "Tachycardia",
        "One ectopic heartbeat"
      ],
      "a": 0,
      "fb": [
        null,
        "Bradycardia describes a slower heart rate.",
        "Tachycardia describes a faster heart rate.",
        "A single ectopic beat can interrupt an otherwise regular pattern."
      ],
      "why": "Absent distinct P waves with irregular QRS intervals can suggest atrial fibrillation."
    }
  ]
});
