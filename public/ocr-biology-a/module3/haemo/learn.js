/* Unpublished OCR haemoglobin Learn draft. */
window.OcrLearn = {
  "takeHome": [
    "Haemoglobin is a protein with quaternary structure: four polypeptide chains, each with a haem group containing Fe²⁺ that binds oxygen.",
    "Affinity is how readily haemoglobin binds oxygen. It loads oxygen where the partial pressure is high (lungs) and unloads it where it is low (respiring tissues).",
    "The dissociation curve is S-shaped because binding the first oxygen changes the shape of haemoglobin, making further binding easier (cooperative binding)."
  ],
  "sections": [
    {
      "title": "Haemoglobin structure",
      "text": [
        "Haemoglobins are a group of chemically similar proteins with a <b>quaternary structure</b>: four polypeptide chains, each with a <b>haem group</b> containing iron (Fe²⁺) that binds oxygen."
      ],
      "question": {
        "ask": "How many oxygen molecules can one haemoglobin molecule bind?",
        "hint": "Count the haem groups.",
        "why": "Each of the four haem groups can bind one oxygen molecule.",
        "options": [
          {
            "text": "Four",
            "right": true
          },
          {
            "text": "One",
            "why": "Haemoglobin has four polypeptide subunits."
          },
          {
            "text": "Two",
            "why": "Each of the four subunits has a haem group."
          },
          {
            "text": "Eight",
            "why": "Each haem group binds one oxygen molecule."
          }
        ]
      },
      "figure": "Haemoglobin carries oxygen"
    },
    {
      "title": "Loading and unloading",
      "text": [
        "Haemoglobin <b>loads</b> (associates with) oxygen where the partial pressure of oxygen is high, such as the lungs, and <b>unloads</b> (dissociates) it where the partial pressure is low, such as respiring tissues."
      ],
      "question": {
        "ask": "Where does haemoglobin load oxygen?",
        "hint": "Where is oxygen partial pressure high?",
        "why": "High partial pressure of oxygen in the lungs → haemoglobin loads oxygen.",
        "options": [
          {
            "text": "In the lungs",
            "right": true
          },
          {
            "text": "In the muscles, where there is a lot of oxygen",
            "why": "Respiring muscles use oxygen, so the partial pressure of oxygen there is low."
          },
          {
            "text": "In the heart, where blood is pumped",
            "why": "The heart pumps blood but does not load it with oxygen."
          },
          {
            "text": "In the kidneys, where blood is filtered",
            "why": "The kidneys filter blood; they do not load oxygen."
          }
        ]
      }
    },
    {
      "title": "Affinity",
      "text": [
        "<b>Affinity</b> is how readily haemoglobin binds oxygen."
      ],
      "question": {
        "ask": "What is meant by the affinity of haemoglobin for oxygen?",
        "hint": "Think about how readily oxygen binds.",
        "why": "High affinity: binds oxygen readily, releases it less readily. Low affinity: releases oxygen readily.",
        "options": [
          {
            "text": "How readily haemoglobin associates with oxygen",
            "right": true
          },
          {
            "text": "The total mass of oxygen carried by the blood",
            "why": "This depends on the amount of haemoglobin, not its affinity."
          },
          {
            "text": "The speed at which blood flows to the tissues",
            "why": "Flow rate is not a property of haemoglobin."
          },
          {
            "text": "The partial pressure of oxygen in the lungs",
            "why": "This is a property of the air, not the haemoglobin."
          }
        ]
      }
    },
    {
      "title": "Cooperative binding",
      "text": [
        "The oxyhaemoglobin dissociation curve is S-shaped. Binding of the first oxygen changes the shape of the haemoglobin, making it easier for further oxygen molecules to bind: <b>cooperative binding</b>."
      ],
      "question": {
        "ask": "What happens after the first oxygen molecule binds to haemoglobin?",
        "hint": "Think about the remaining binding sites.",
        "why": "Binding changes haemoglobin’s shape, increasing the affinity of the remaining sites.",
        "options": [
          {
            "text": "Further oxygen molecules bind more easily.",
            "right": true
          },
          {
            "text": "No further oxygen molecules can bind.",
            "why": "A haemoglobin molecule has more than one haem group."
          },
          {
            "text": "The haem groups are removed.",
            "why": "Haem groups remain part of the protein."
          },
          {
            "text": "The blood stops carrying oxygen.",
            "why": "Haemoglobin transports oxygen in the blood."
          }
        ]
      },
      "figure": "Oxygen loading and saturation"
    },
    {
      "title": "Carbon monoxide",
      "text": [
        "<b>Carbon monoxide</b> binds to haem groups and forms <b>carboxyhaemoglobin</b>. Fewer haem groups are left for oxygen, so the maximum saturation falls. The remaining haem groups hold oxygen more tightly, so less oxygen is unloaded where the partial pressure of oxygen is low."
      ],
      "question": {
        "ask": "Why does carbon monoxide reduce the oxygen carried by blood?",
        "hint": "Consider the binding sites on haemoglobin.",
        "why": "Carbon monoxide binds to haem groups.",
        "options": [
          {
            "text": "It occupies some haem groups, leaving fewer available for oxygen.",
            "right": true
          },
          {
            "text": "It increases the number of haem groups.",
            "why": "Haemoglobin has four haem groups."
          },
          {
            "text": "It converts oxygen into carbon dioxide.",
            "why": "Carbon monoxide does not perform this conversion."
          },
          {
            "text": "It removes all red blood cells.",
            "why": "Carbon monoxide binds to haemoglobin inside red blood cells."
          }
        ]
      }
    }
  ],
  "big": {
    "ask": "How does haemoglobin load and unload oxygen?",
    "model": "Each haemoglobin molecule can bind oxygen reversibly. It loads oxygen where oxygen partial pressure is high and unloads it where oxygen partial pressure is low."
  }
};
