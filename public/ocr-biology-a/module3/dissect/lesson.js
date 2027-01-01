/* Copied AQA dissection notes, with new OCR gas exchange Challenge. */
window.OcrDissectCopy = {
  "concept": {
    "id": "dissect",
    "title": "Dissection (RP5)",
    "spec": "OCR H420 3.1.1(g–h)",
    "needs": [],
    "key": [
      "Examine and draw the gaseous exchange system of a bony fish and/or insect trachea.",
      "Use a <b>sharp</b> scalpel, cut <b>away from your body</b>, on a dissecting board. Wash your hands afterwards and dispose of tissue safely.",
      "Scientific drawings use clear, continuous lines, no shading, label lines drawn with a ruler that do not cross, and a scale or magnification.",
      "Ethical issues: animals may be killed for dissection. Organs from animals killed for food reduce this concern."
    ],
    "gate": "Dissection connects diagrams to real tissue. Examine and draw the structures you can see.",
    "st": 4,
    "qs": []
  },
  "challenge": {
    "teaching": "<p>Follow safe practical instructions, examine the structures visible and record them with clear biological drawings.</p>",
    "tasks": {
      "di-cover": {
        "route": "challenge",
        "teaching": "<p>A gill arch supports gill filaments. External structures can protect delicate tissues.</p>",
        "title": "Expose the gills",
        "intro": "<p>Use your knowledge of practical examination and drawing.</p>",
        "prompt": "Which structure can be removed to expose the gills?",
        "next": "di-secure",
        "kind": "choice",
        "choices": [
          [
            "operculum",
            "Operculum"
          ],
          [
            "tracheole",
            "Tracheole"
          ],
          [
            "alveolus",
            "Alveolus"
          ],
          [
            "stoma",
            "Stoma"
          ]
        ],
        "answer": "operculum",
        "hints": [
          "Think about the structure or safe practical method described in the lesson."
        ],
        "correct": "The operculum covers the gills.",
        "retry": "Look again at the practical method in the lesson.",
        "model": "The operculum covers the gills."
      },
      "di-secure": {
        "route": "challenge",
        "teaching": "<p>Plan dissections using a stable board and suitable equipment. Avoid holding a specimen by hand while cutting.</p>",
        "title": "Secure a specimen",
        "intro": "<p>Use your knowledge of practical examination and drawing.</p>",
        "prompt": "How can a fish be secured on the dissection board?",
        "next": "di-safety",
        "kind": "choice",
        "choices": [
          [
            "pins",
            "Use pins"
          ],
          [
            "hand",
            "Hold it by hand while cutting"
          ],
          [
            "air",
            "Suspend it in air"
          ],
          [
            "warm",
            "Heat the specimen"
          ]
        ],
        "answer": "pins",
        "hints": [
          "Think about the structure or safe practical method described in the lesson."
        ],
        "correct": "Pins can secure the specimen without holding it by hand while cutting.",
        "retry": "Look again at the practical method in the lesson.",
        "model": "Pins can secure the specimen without holding it by hand while cutting."
      },
      "di-safety": {
        "route": "challenge",
        "teaching": "<p>A scalpel is sharp and must be handled under supervision. Keep body parts clear of the blade.</p>",
        "title": "Safe cutting",
        "intro": "<p>Use your knowledge of practical examination and drawing.</p>",
        "prompt": "Which direction should the scalpel cut?",
        "next": "di-identify",
        "kind": "choice",
        "choices": [
          [
            "away",
            "Away from the body"
          ],
          [
            "towards",
            "Towards the body"
          ],
          [
            "hand",
            "Towards the hand holding the specimen"
          ],
          [
            "none",
            "Without a dissection board"
          ]
        ],
        "answer": "away",
        "hints": [
          "Think about the structure or safe practical method described in the lesson."
        ],
        "correct": "Cut away from the body using a dissection board.",
        "retry": "Look again at the practical method in the lesson.",
        "model": "Cut away from the body using a dissection board."
      },
      "di-identify": {
        "route": "challenge",
        "teaching": "<p>An exchange surface needs a large surface area and a short diffusion distance. Gill filaments are supported on gill arches.</p>",
        "title": "Identify the structures",
        "intro": "<p>Use your knowledge of practical examination and drawing.</p>",
        "prompt": "What are the small exchange plates on a fish gill filament called?",
        "next": "di-lines",
        "kind": "choice",
        "choices": [
          [
            "lamellae",
            "Gill lamellae"
          ],
          [
            "alveoli",
            "Alveoli"
          ],
          [
            "tracheoles",
            "Tracheoles"
          ],
          [
            "stomata",
            "Stomata"
          ]
        ],
        "answer": "lamellae",
        "hints": [
          "Think about the structure or safe practical method described in the lesson."
        ],
        "correct": "Gill filaments bear lamellae.",
        "retry": "Look again at the practical method in the lesson.",
        "model": "Gill filaments bear lamellae."
      },
      "di-lines": {
        "route": "challenge",
        "teaching": "<p>Biological drawings record structures that can be observed. They should show the proportions accurately.</p>",
        "title": "Drawing lines",
        "intro": "<p>Use your knowledge of practical examination and drawing.</p>",
        "prompt": "Which feature belongs in a biological drawing?",
        "next": "di-labels",
        "kind": "choice",
        "choices": [
          [
            "lines",
            "Clear single continuous lines"
          ],
          [
            "shade",
            "Heavy shading"
          ],
          [
            "sketch",
            "Several sketchy outlines for each boundary"
          ],
          [
            "guess",
            "Structures added from memory"
          ]
        ],
        "answer": "lines",
        "hints": [
          "Think about the structure or safe practical method described in the lesson."
        ],
        "correct": "Draw visible structures using clear single lines without shading.",
        "retry": "Look again at the practical method in the lesson.",
        "model": "Draw visible structures using clear single lines without shading."
      },
      "di-labels": {
        "route": "challenge",
        "teaching": "<p>Labels identify structures in a drawing. Each label should point precisely to the structure it names.</p>",
        "title": "Labels",
        "intro": "<p>Use your knowledge of practical examination and drawing.</p>",
        "prompt": "How should label lines be drawn?",
        "next": "di-microscope",
        "kind": "choice",
        "choices": [
          [
            "ruled",
            "Straight, ruled and not crossing"
          ],
          [
            "arrows",
            "As arrows showing blood flow"
          ],
          [
            "cross",
            "Crossing to save space"
          ],
          [
            "colour",
            "Using colours instead of words"
          ]
        ],
        "answer": "ruled",
        "hints": [
          "Think about the structure or safe practical method described in the lesson."
        ],
        "correct": "Use straight ruled label lines that do not cross.",
        "retry": "Look again at the practical method in the lesson.",
        "model": "Use straight ruled label lines that do not cross."
      },
      "di-microscope": {
        "route": "challenge",
        "teaching": "<p>Biologists select equipment according to the size of the structure. A prepared specimen can reveal features that are difficult to see unaided.</p>",
        "title": "Examine the gills",
        "intro": "<p>Use your knowledge of practical examination and drawing.</p>",
        "prompt": "Describe one way to examine removed gills closely.",
        "next": null,
        "kind": "written",
        "hints": [
          "Say what tissue is examined and how."
        ],
        "criteria": "<p>Mark point:</p><ul><li>Observe removed gills under a microscope.</li></ul>",
        "model": "Remove the gills and observe them under a microscope."
      }
    },
    "ids": [
      "di-cover",
      "di-secure",
      "di-safety",
      "di-identify",
      "di-lines",
      "di-labels",
      "di-microscope"
    ],
    "previousTask": {
      "di-secure": "di-cover",
      "di-safety": "di-secure",
      "di-identify": "di-safety",
      "di-lines": "di-identify",
      "di-labels": "di-lines",
      "di-microscope": "di-labels"
    }
  }
};
