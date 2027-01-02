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
        "title": "Reach the gills",
        "intro": "<p>A student has a whole mackerel and wants to see its gills without damaging them.</p>",
        "prompt": "What should the student cut away first?",
        "kind": "choice",
        "choices": [
          [
            "right",
            "The operculum"
          ],
          [
            "w1",
            "The lower jaw"
          ],
          [
            "w2",
            "A pectoral fin"
          ],
          [
            "w3",
            "The gill arches"
          ]
        ],
        "answer": "right",
        "hints": [
          "What protects the gills on each side of the head?"
        ],
        "correct": "Cut away the operculum, the flap that covers and protects the gills.",
        "retry": "The student wants to uncover the gills, not remove them.",
        "model": "Cut away the operculum, the flap that covers and protects the gills.",
        "teaching": "<ul><li>Gills lie inside a cavity on each side of the head.</li><li>Think about which structure stands between the outside and that cavity.</li></ul>",
        "next": "di-secure"
      },
      "di-secure": {
        "route": "challenge",
        "title": "Filaments stuck together",
        "intro": "<p>A student removes one gill. The filaments have clumped into a flat red mass, so their arrangement cannot be seen.</p>",
        "prompt": "What should the student do?",
        "kind": "choice",
        "choices": [
          [
            "right",
            "Place the gill in a dish of water"
          ],
          [
            "w1",
            "Press the gill flat under a heavy slide"
          ],
          [
            "w2",
            "Leave the gill to dry for a few minutes"
          ],
          [
            "w3",
            "Scrape the filaments off the gill arch"
          ]
        ],
        "answer": "right",
        "hints": [
          "Think about what supports the gills in a living fish."
        ],
        "correct": "In water the filaments float apart, so their arrangement can be seen and drawn.",
        "retry": "The filaments need support so that they separate, without being damaged.",
        "model": "In water the filaments float apart, so their arrangement can be seen and drawn.",
        "teaching": "<ul><li>Gill filaments are thin and have little support of their own.</li><li>In a living fish, the surrounding water holds them apart.</li></ul>",
        "next": "di-safety"
      },
      "di-safety": {
        "route": "challenge",
        "title": "Judge the method",
        "intro": "<p>A student says: “I will hold the fish in my hand and cut towards my thumb, so that I have more control.”</p>",
        "prompt": "Give two changes that would make this method safer. (2 marks)",
        "kind": "written",
        "hints": [
          "Think about where the specimen rests and where the blade travels."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Put the specimen on a dissection board (pin it if needed), not in the hand.</li><li>Cut away from the body and fingers.</li></ul>",
        "model": "Place the fish on a dissection board, pinning it if needed, and cut away from your hands and body.",
        "teaching": "<ul><li>Safety steps remove a particular risk from the blade or the specimen.</li><li>Check where the hands are compared with the direction of each cut.</li></ul>",
        "next": "di-identify"
      },
      "di-identify": {
        "route": "challenge",
        "title": "Closer look",
        "intro": "<p>Under a microscope, a student sees many small, thin folds along each gill filament.</p>",
        "prompt": "Name the folds and explain how they help oxygen uptake. (2 marks)",
        "kind": "written",
        "hints": [
          "Name the structure first, then link it to one factor affecting diffusion."
        ],
        "criteria": "<p>Mark points:</p><ul><li>They are lamellae (gill plates).</li><li>They give a large surface area (and a short diffusion distance), so oxygen diffuses into the blood faster.</li></ul>",
        "model": "The folds are lamellae. They give a large surface area, so more oxygen can diffuse into the blood each second.",
        "teaching": "<ul><li>Structures seen on a filament are linked to how fast substances can cross.</li><li>Surface area and diffusion distance both affect the rate of diffusion.</li></ul>",
        "next": "di-lines"
      },
      "di-lines": {
        "route": "challenge",
        "title": "Improve the drawing",
        "intro": "<p>A student’s drawing of a gill has shading, several sketchy lines around each filament, and label lines that cross.</p>",
        "prompt": "Suggest three improvements. (3 marks)",
        "kind": "written",
        "hints": [
          "Check the outlines, the filling and the label lines in turn."
        ],
        "criteria": "<p>Mark points:</p><ul><li>Use single, clear, continuous lines.</li><li>Do not shade.</li><li>Use straight, ruled label lines that do not cross.</li></ul>",
        "model": "Draw each boundary with one continuous line, remove the shading and rule label lines so that they do not cross.",
        "teaching": "<ul><li>A biological drawing records what can be seen as clearly as possible.</li><li>Anything that blurs a boundary or hides a label makes it less useful.</li></ul>",
        "next": "di-labels"
      },
      "di-labels": {
        "route": "challenge",
        "title": "Calculate the magnification",
        "intro": "<p>In a student’s drawing, a gill filament is 60 mm long. The real filament is 4 mm long.</p>",
        "prompt": "Calculate the magnification of the drawing.",
        "kind": "number",
        "answer": 15,
        "tolerance": 0.01,
        "unitLabel": "×",
        "hints": [
          "Compare the drawn length with the real length, in the same unit."
        ],
        "correct": "Magnification = 60 ÷ 4 = × 15.",
        "retry": "Divide the size of the drawing by the real size.",
        "model": "× 15",
        "teaching": "<ul><li>Magnification is image size divided by actual size, with both in the same unit.</li><li>For example, an image of 30 mm from an object of 3 mm is × 10.</li></ul>",
        "next": "di-microscope"
      },
      "di-microscope": {
        "route": "challenge",
        "title": "Insect tracheae",
        "intro": "<p>A student looks at tracheae from an insect on a microscope slide and sees branching tubes with ridged walls.</p>",
        "prompt": "Suggest what the ridges do, and why this matters for gas exchange. (2 marks)",
        "kind": "written",
        "hints": [
          "Compare with the rings in the wall of a mammal’s trachea."
        ],
        "criteria": "<p>Mark points:</p><ul><li>The ridges (rings of chitin) support the tracheae / stop them collapsing.</li><li>So air can still move along them to the tracheoles when pressure changes.</li></ul>",
        "model": "The ridges are rings of chitin that hold the tubes open, so air can keep reaching the tracheoles when pressure falls.",
        "teaching": "<ul><li>Air tubes must stay open while pressure inside the body changes.</li><li>Link a feature of the wall to what it does for the space inside.</li></ul>",
        "next": null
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
