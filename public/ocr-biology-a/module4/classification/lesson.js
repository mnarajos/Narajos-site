window.OcrClassificationCopy={
  "id": "classification",
  "slug": "classification",
  "title": "Classification, kingdoms and domains",
  "source": [
    "a4",
    "species"
  ],
  "family": {
    "id": "ocr-classification",
    "title": "Classification, kingdoms and domains",
    "topics": [
      "a4"
    ],
    "papers": [],
    "specification": "OCR H420 4.2.2(a,b,c,d)",
    "principle": "Use the hierarchy from domain to species and the two-part scientific name.",
    "model": [
      "For sexually reproducing organisms, members of a species can interbreed to produce fertile offspring. This test cannot be applied directly to fossils or asexual organisms; other evidence is needed.\n\nCourtship behaviour can be a precursor to successful mating. It enables individuals to recognise members of their own species, identify a mate that is capable of breeding, and synchronise mating.\n\nCourtship behaviour is often species-specific, so it can contribute evidence for species classification.",
      "Phylogenetic classification groups species based on their evolutionary history (phylogeny).\n\nIt is hierarchical: small groups are placed inside larger groups, with no overlap.\n\nThe hierarchy is: domain, kingdom, phylum, class, order, family, genus, species.\n\nA binomial is a universally used two-part scientific name: a capitalised genus name followed by a lower-case specific epithet, for example Homo sapiens. The full binomial identifies the species. Print it in italics, or underline each word separately when handwriting.\n\nOn a phylogenetic tree, the more recently two species share a common ancestor, the more closely related they are. The common ancestor is often extinct: species evolve from a shared ancestor, not from each other.",
      "The five-kingdom system groups organisms as Prokaryotae, Protoctista, Fungi, Plantae and Animalia. Compare cell structure, organisation and nutrition together; one feature alone may not identify a kingdom.",
      "Protoctista contains diverse eukaryotes, many unicellular, with some multicellular forms. Some photosynthesise; others obtain organic nutrients. Being unicellular alone does not establish that an organism is a prokaryote.",
      "Bacteria and Archaea are separate domains of prokaryotes. Both lack a membrane-bound nucleus and have 70S ribosomes. Bacterial cell walls contain peptidoglycan; archaeal walls do not. Both groups usually have circular DNA. Bacteria usually lack histones; many archaea have histones associated with DNA. Archaeal membranes have ether-linked lipids, unlike the ester-linked lipids typical of bacteria. Ribosomal RNA evidence also separates the domains. Some archaea live in extreme conditions, but habitat alone cannot identify the domain.",
      "Eukarya includes organisms with membrane-bound nuclei and organelles. Nuclear chromosomes are linear and associated with histones; cytoplasmic ribosomes are 80S. Mitochondria and chloroplasts have smaller 70S ribosomes. The domain includes the eukaryotic kingdoms, not just animals.",
      "Original classifications relied heavily on observable similarities. Comparisons of biological molecules, including ribosomal RNA and DNA sequences, revealed relationships that appearance alone missed. The three-domain system separates Bacteria from Archaea; the older five-kingdom model placed prokaryotes together in Prokaryotae."
    ],
    "checks": [
      {
        "kind": "choice",
        "prompt": "When do two organisms belong to the same species?",
        "options": [
          [
            "When their offspring are fertile",
            "Compare the option with the explanation."
          ],
          [
            "When they look very similar",
            "Different species can look similar."
          ],
          [
            "When they live in the same habitat and eat the same food",
            "Many species share habitats."
          ],
          [
            "When they can produce any offspring",
            "Horses and donkeys produce mules, which are infertile."
          ]
        ],
        "answer": 0,
        "why": "The key word is fertile.",
        "hints": [
          "Use the relationship explained above."
        ]
      },
      {
        "kind": "choice",
        "prompt": "How is the scientific name Homo sapiens made up?",
        "options": [
          [
            "Genus name, then species name",
            "Compare the option with the explanation."
          ],
          [
            "Species name, then genus name",
            "The genus comes first."
          ],
          [
            "Family name, then genus name",
            "Only genus and species are used."
          ],
          [
            "Kingdom name, then species name",
            "Only genus and species are used."
          ]
        ],
        "answer": 0,
        "why": "Binomial: Genus (capital) + species (lower case).",
        "hints": [
          "Use the relationship explained above."
        ]
      },
      {
        "kind": "choice",
        "prompt": "An organism has nuclei, chitin cell walls and extracellular digestion followed by absorption. Which kingdom fits?",
        "options": [
          [
            "Fungi",
            ""
          ],
          [
            "Plantae",
            "Plant cell walls contain cellulose; this combination describes a different mode of nutrition."
          ],
          [
            "Animalia",
            "Animal cells lack cell walls and typically obtain food by ingestion."
          ],
          [
            "Prokaryotae",
            "Prokaryotes lack membrane-bound nuclei."
          ]
        ],
        "answer": 0,
        "why": "Fungi have eukaryotic cells, chitin walls and absorb nutrients after extracellular digestion.",
        "hints": [
          "Use the comparison in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "A unicellular organism has a membrane-bound nucleus and chloroplasts. Which statement is justified?",
        "options": [
          [
            "It is eukaryotic; these features can occur in protoctists.",
            ""
          ],
          [
            "It must be prokaryotic because it is unicellular.",
            "Unicellular organisms include both prokaryotes and eukaryotes."
          ],
          [
            "It must be an animal because it has a nucleus.",
            "Nuclei occur in other eukaryotic kingdoms, while animal cells do not have chloroplasts."
          ],
          [
            "It must be a fungus because it contains chloroplasts.",
            "Fungi do not use chloroplasts for photosynthesis."
          ]
        ],
        "answer": 0,
        "why": "A nucleus identifies a eukaryotic cell; photosynthetic unicellular protoctists exist.",
        "hints": [
          "Use the comparison in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Which observation helps distinguish Archaea from Bacteria?",
        "options": [
          [
            "Ribosomal RNA and cell-wall chemistry differ.",
            ""
          ],
          [
            "Only Archaea lack a membrane-bound nucleus.",
            "Both domains are prokaryotic and lack a membrane-bound nucleus."
          ],
          [
            "Only Bacteria can be unicellular.",
            "Both domains include unicellular organisms."
          ],
          [
            "Living in a hot environment proves an organism is archaeal.",
            "Habitat is not a definitive molecular or cellular classification criterion."
          ]
        ],
        "answer": 0,
        "why": "Molecular evidence and cell-wall composition distinguish the two prokaryotic domains.",
        "hints": [
          "Use the comparison in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Which combination supports placement in Eukarya?",
        "options": [
          [
            "A membrane-bound nucleus and 80S cytoplasmic ribosomes.",
            ""
          ],
          [
            "No membrane-bound nucleus and a peptidoglycan wall.",
            "This combination describes bacterial organisation."
          ],
          [
            "No nucleus and archaeal membrane lipids.",
            "This combination supports archaeal rather than eukaryotic organisation."
          ],
          [
            "A unicellular body without information about its cells.",
            "Unicellular organisms occur in more than one domain."
          ]
        ],
        "answer": 0,
        "why": "The nucleus and cytoplasmic ribosome type support eukaryotic organisation.",
        "hints": [
          "Use the comparison in the explanation."
        ]
      },
      {
        "kind": "choice",
        "prompt": "Why can molecular evidence lead to a revised classification?",
        "options": [
          [
            "It can reveal evolutionary relationships missed by appearance.",
            ""
          ],
          [
            "It guarantees that organisms with similar shapes are closest relatives.",
            "Similar environments can produce similar features in less closely related groups."
          ],
          [
            "It makes all observable characteristics irrelevant.",
            "Observable characteristics remain evidence, though molecular data can change their interpretation."
          ],
          [
            "It turns a domain into the same rank as a genus.",
            "Domain and genus remain different levels of the hierarchy."
          ]
        ],
        "answer": 0,
        "why": "Classification is revised to reflect evidence about evolutionary history and relationships.",
        "hints": [
          "Use the comparison in the explanation."
        ]
      }
    ],
    "stepFigures": [
      "OcrClassificationFigures:species/0",
      "OcrClassificationFigures:taxonomy/0",
      "OcrClassificationFigures:kingdoms/0",
      null,
      "OcrClassificationFigures:domains/0",
      null,
      null
    ],
    "keyFigure": "OcrClassificationFigures:species/0",
    "links": [],
    "stepHeadings": [
      "Species and courtship behaviour",
      "Phylogenetic classification",
      "Five kingdoms",
      "The varied protoctists",
      "Bacteria and Archaea",
      "Eukarya",
      "Why classification changes"
    ],
    "tasks": [
      {
        "kind": "writing",
        "prompt": "A microorganism has no membrane-bound nucleus. Its wall lacks peptidoglycan and its ribosomal RNA groups with known archaea. Explain its proposed domain and why the absence of a nucleus alone is insufficient.",
        "points": [
          "Archaea is supported by the molecular grouping and wall composition.",
          "Both Bacteria and Archaea lack a nucleus, so that feature alone does not distinguish them."
        ],
        "hints": [
          "Link the evidence to the biological relationship."
        ]
      },
      {
        "kind": "writing",
        "prompt": "Two birds have similar plumage but differ strongly across several homologous DNA sequences. Explain why their classification might be reviewed, and why one short sequence would be weaker evidence.",
        "points": [
          "Appearance can conceal differences in ancestry or reflect similar selection pressures.",
          "Several comparable sequences provide broader evidence; one short sequence may not represent the genome or the overall evolutionary relationship."
        ],
        "hints": [
          "Link the evidence to the biological relationship."
        ]
      }
    ]
  },
  "tasks": {
    "sp-define": {
      "route": "challenge",
      "teaching": "<ul><li>Some biological definitions use evidence from reproduction rather than appearance alone.</li><li>Apply the relevant criterion to the outcome described.</li></ul>",
      "title": "Same species?",
      "intro": "<p>A horse and a donkey can mate and produce a mule, but mules are infertile.</p>",
      "prompt": "Are horses and donkeys the same species?",
      "kind": "choice",
      "choices": [
        [
          "no",
          "No, because their offspring are not fertile"
        ],
        [
          "yes",
          "Yes, because they can produce offspring"
        ],
        [
          "looks",
          "Yes, because they look similar"
        ],
        [
          "maybe",
          "No, because they live in different places"
        ]
      ],
      "answer": "no",
      "hints": [
        "The definition needs fertile offspring."
      ],
      "correct": "Members of a species produce fertile offspring; mules are infertile, so horses and donkeys are different species.",
      "retry": "Producing offspring is not enough.",
      "model": "No: the offspring are infertile.",
      "next": "sp-fireflies"
    },
    "sp-fireflies": {
      "route": "challenge",
      "teaching": "<ul><li>Courtship occurs before mating and can involve visual, sound or chemical signals.</li><li>Signals can convey information about the individuals involved.</li></ul>",
      "title": "Firefly flashes",
      "intro": "<p>Male fireflies of different species flash in different patterns. Females only respond to the pattern of their own species.</p>",
      "prompt": "What is the main function of this courtship behaviour?",
      "kind": "choice",
      "choices": [
        [
          "recog",
          "To recognise members of the same species"
        ],
        [
          "food",
          "To find food"
        ],
        [
          "warm",
          "To keep warm"
        ],
        [
          "predator",
          "To scare predators"
        ]
      ],
      "answer": "recog",
      "hints": [
        "Females respond only to their own species."
      ],
      "correct": "Species-specific signals let individuals recognise members of their own species.",
      "retry": "Think about why the pattern is species-specific.",
      "model": "Species recognition.",
      "next": "sp-percent"
    },
    "sp-percent": {
      "route": "challenge",
      "teaching": "<ul><li>A percentage expresses a proportion out of 100.</li><li>For example, 15 out of 20 is 75%.</li></ul>",
      "title": "Responses to signals",
      "intro": "<div class=\"osm-table-wrap\" tabindex=\"0\" role=\"region\" aria-label=\"Female responses to male flash patterns\"><table><caption>Females responding out of 40 tested (simulated)</caption><thead><tr><th scope=\"col\">Flash pattern played</th><th scope=\"col\">Females responding</th></tr></thead><tbody><tr><th scope=\"row\">Own species</th><td>34</td></tr><tr><th scope=\"row\">Other species</th><td>2</td></tr></tbody></table></div>",
      "prompt": "What percentage of females responded to their own species’ pattern?",
      "kind": "number",
      "answer": 85,
      "tolerance": 0.01,
      "unitLabel": "%",
      "hints": [
        "⟦34|40⟧ × 100."
      ],
      "correct": "⟦34|40⟧ × 100% = 85%.",
      "retry": "Divide by 40, then multiply by 100.",
      "model": "85%.",
      "next": "sp-explain"
    },
    "sp-explain": {
      "route": "challenge",
      "teaching": "<ul><li>Courtship is behaviour that precedes mating.</li><li>Consider how signals can affect whether and when two individuals reproduce.</li></ul>",
      "title": "Why courtship matters",
      "intro": "<p>Many birds perform long courtship displays before mating.</p>",
      "prompt": "Explain two ways courtship behaviour increases the chance of successful mating. (2 marks)",
      "kind": "written",
      "hints": [
        "Use the functions in the key points."
      ],
      "criteria": "<p>Mark points:</p><ul><li>Recognise a member of the same species (so offspring are fertile).</li><li>Identify a mate capable of breeding / sexually mature.</li><li>Synchronise mating so gametes are released at the same time.</li></ul><p>Any two.</p>",
      "model": "Courtship lets a bird recognise a member of its own species, so any offspring will be fertile, and identify a mate that is capable of breeding. It also synchronises mating.",
      "next": "sp-sync"
    },
    "sp-sync": {
      "route": "challenge",
      "teaching": "<ul><li>Gametes are reproductive cells involved in fertilisation.</li><li>Consider how both time and the location of cells affect the chance of fertilisation.</li></ul>",
      "title": "Synchronising mating",
      "intro": "<p>In sea urchins, eggs and sperm are released into the sea.</p>",
      "prompt": "Why is synchronising release important?",
      "kind": "choice",
      "choices": [
        [
          "time",
          "Gametes survive only briefly, so they must be released at the same time to meet"
        ],
        [
          "food",
          "So the urchins can feed together"
        ],
        [
          "predator",
          "So predators are confused"
        ],
        [
          "none",
          "It is not important for sea urchins"
        ]
      ],
      "answer": "time",
      "hints": [
        "What happens to gametes in the sea over time?"
      ],
      "correct": "Gametes in water survive a short time and disperse, so releasing them together makes fertilisation more likely.",
      "retry": "Think about the gametes.",
      "model": "So gametes meet before they die or disperse.",
      "next": "sp-classify"
    },
    "sp-classify": {
      "route": "challenge",
      "teaching": "<ul><li>Behavioural evidence can be used when considering relationships between populations.</li><li>Distinguish what was observed from what the observation can establish about reproduction.</li></ul>",
      "title": "Courtship as evidence",
      "intro": "<p>Two populations of lacewings look identical, but their courtship songs are different. They do not mate with each other in the wild.</p>",
      "prompt": "Explain why a biologist might classify them as two species. (2 marks)",
      "kind": "written",
      "hints": [
        "Link courtship to producing fertile offspring."
      ],
      "criteria": "<p>Mark points:</p><ul><li>Courtship songs are species-specific, so different songs suggest different species.</li><li>They do not mate in the wild, so they are unlikely to produce fertile offspring together, which suggests they are separate species.</li></ul>",
      "model": "Courtship is species-specific, so different songs suggest they are different species. The populations do not mate in the wild, so they are unlikely to produce fertile offspring together, which suggests they are separate species. This observation alone does not show that they could not.",
      "next": "sp-evaluate"
    },
    "sp-evaluate": {
      "route": "challenge",
      "teaching": "<ul><li>A biological species definition uses reproductive evidence, but real populations can be difficult to classify.</li><li>Evaluate how well all the evidence fits the definition and consider its limitations.</li></ul>",
      "title": "Evaluate the claim",
      "intro": "<p>In captivity, lions and tigers sometimes mate. Some female offspring (ligers) have been fertile, but male ligers are infertile. In the wild, lions and tigers do not mate.</p>",
      "prompt": "A student says: “Lions and tigers are the same species because some ligers are fertile.” Evaluate this statement. (3 marks)",
      "kind": "written",
      "hints": [
        "Does the definition fit cleanly?"
      ],
      "criteria": "<p>Mark points:</p><ul><li>For: some fertile offspring suggests they are closely related.</li><li>Against: male ligers are infertile, so they do not reliably produce fertile offspring.</li><li>Against: in the wild they do not mate / courtship and ranges differ, so they are kept as separate species; the definition can be hard to apply.</li></ul><p>Any three.</p>",
      "model": "Some fertile female ligers shows lions and tigers are closely related. But male ligers are infertile, so the two do not reliably produce fertile offspring, and in the wild they do not mate at all. They are classified as separate species; this case shows the definition is not always easy to apply.",
      "next": "ocr-apply-0"
    },
    "ocr-apply-0": {
      "route": "challenge",
      "title": "Apply the ideas 1",
      "intro": "",
      "prompt": "A microorganism has no membrane-bound nucleus. Its wall lacks peptidoglycan and its ribosomal RNA groups with known archaea. Explain its proposed domain and why the absence of a nucleus alone is insufficient.",
      "kind": "written",
      "hints": [
        "Link the evidence to the biological relationship."
      ],
      "teaching": "<p>Combine independent cell and molecular evidence. A shared feature does not necessarily distinguish two groups.</p>",
      "criteria": "<ul><li>Archaea is supported by the molecular grouping and wall composition.</li><li>Both Bacteria and Archaea lack a nucleus, so that feature alone does not distinguish them.</li></ul>",
      "model": "<ul><li><strong>Archaea is supported by the molecular grouping and wall composition.</strong></li><li><strong>Both Bacteria and Archaea lack a nucleus, so that feature alone does not distinguish them.</strong></li></ul>",
      "next": "ocr-apply-1"
    },
    "ocr-apply-1": {
      "route": "challenge",
      "title": "Apply the ideas 2",
      "intro": "",
      "prompt": "Two birds have similar plumage but differ strongly across several homologous DNA sequences. Explain why their classification might be reviewed, and why one short sequence would be weaker evidence.",
      "kind": "written",
      "hints": [
        "Link the evidence to the biological relationship."
      ],
      "teaching": "<p>Classification is a testable account of relationships. Compare homologous evidence and consider the amount of information sampled.</p>",
      "criteria": "<ul><li>Appearance can conceal differences in ancestry or reflect similar selection pressures.</li><li>Several comparable sequences provide broader evidence; one short sequence may not represent the genome or the overall evolutionary relationship.</li></ul>",
      "model": "<ul><li><strong>Appearance can conceal differences in ancestry or reflect similar selection pressures.</strong></li><li><strong>Several comparable sequences provide broader evidence; one short sequence may not represent the genome or the overall evolutionary relationship.</strong></li></ul>",
      "next": null
    }
  },
  "challengeIds": [
    "sp-define",
    "sp-fireflies",
    "sp-percent",
    "sp-explain",
    "sp-sync",
    "sp-classify",
    "sp-evaluate",
    "ocr-apply-0",
    "ocr-apply-1"
  ],
  "takeHome": [
    "Use the hierarchy from domain to species and the two-part scientific name.",
    "Compare the five kingdoms using cell features, organisation and nutrition.",
    "Three domains reflect molecular evidence; phylogeny concerns evolutionary history and relationships."
  ],
  "figures": {
    "species": "<figure class=\"kc-visual\"><div class=\"kc-visual-heading\"><strong>Great crested grebe courtship</strong></div><img src=\"/assets/catchup-photos/grebe-courtship.webp\" width=\"960\" height=\"640\" alt=\"Two great crested grebes face one another on the water during a courtship display.\" style=\"display:block;max-width:100%;height:auto;margin:auto\"><figcaption>Notice the birds facing one another: the photographer identifies this as courtship display. Such behaviour can help potential mates recognise and coordinate with each other; a still image cannot show the whole sequence. Credit: Dr. Raju Kasambe, <a href=\"https://commons.wikimedia.org/wiki/File:Great_Crested_Grebe_Podiceps_cristatus_courtship_display_by_Raju_Kasambe_04.JPG\">source</a>, <a href=\"https://creativecommons.org/licenses/by-sa/3.0/\">CC BY-SA 3.0</a>; resized and converted to WebP.</figcaption></figure>",
    "taxonomy": "<figure class=\"kc-visual\"><div class=\"kc-visual-heading\"><strong>Groups nested within groups</strong></div><div class=\"kc-visual-art\"><svg viewBox=\"0 0 320 250\" role=\"img\" aria-label=\"A simple hierarchy shows the order Primates inside the class Mammalia, which is inside the kingdom Animalia. These are selected ranks within a larger hierarchy.\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;width:100%;min-width:0;height:auto;font:16px system-ui,sans-serif;fill:#233e4c\"><circle cx=\"160\" cy=\"118\" r=\"98\" fill=\"#eff7f3\" stroke=\"#32776d\" stroke-width=\"2\"/><circle cx=\"160\" cy=\"128\" r=\"65\" fill=\"#e4eaf6\" stroke=\"#56799f\" stroke-width=\"2\"/><circle cx=\"160\" cy=\"139\" r=\"40\" fill=\"#f0d3ad\" stroke=\"#a76125\" stroke-width=\"2\"/><text x=\"160\" y=\"43\" text-anchor=\"middle\">Animalia</text><text x=\"160\" y=\"88\" text-anchor=\"middle\">Mammalia</text><text x=\"160\" y=\"145\" text-anchor=\"middle\">Primates</text><text x=\"160\" y=\"235\" text-anchor=\"middle\">Selected ranks only</text></svg></div><figcaption>Follow the nested groups: primates are mammals, and mammals are animals. Only three of the classification ranks are shown.</figcaption></figure><figure class=\"kc-visual\"><div class=\"kc-visual-heading\"><strong>Reading a phylogenetic tree</strong></div><div class=\"kc-visual-art\"><svg viewBox=\"0 0 320 225\" role=\"img\" aria-label=\"A branching tree has three labelled tips: A, B and C. A and B share a more recent common ancestor with one another than either shares with C. The tree does not state the amount of change or a precise time scale.\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;width:100%;min-width:0;height:auto;font:16px system-ui,sans-serif;fill:#233e4c\"><g fill=\"none\" stroke=\"#32776d\" stroke-width=\"3\"><path d=\"M32 110h68M100 110V57h82M100 110v60h82M182 57V31h75M182 57v43h75M182 170h75\"/></g><g fill=\"#a76125\"><circle cx=\"100\" cy=\"110\" r=\"5\"/><circle cx=\"182\" cy=\"57\" r=\"5\"/></g><g text-anchor=\"start\"><text x=\"267\" y=\"37\">A</text><text x=\"267\" y=\"105\">B</text><text x=\"267\" y=\"176\">C</text></g><text x=\"160\" y=\"211\" text-anchor=\"middle\">Branch points = shared ancestors</text></svg></div><figcaption>Trace A and B back to their shared branch point, then compare it with the older branch shared with C. Tip positions alone do not establish relatedness.</figcaption></figure><figure class=\"kc-visual\"><p><i>Homo sapiens</i></p><figcaption>The genus starts with a capital letter; the specific epithet starts lower case. Both words are italicised in print.</figcaption></figure>"
  }
};
window.ALevelTeachingFamilies={[window.OcrClassificationCopy.family.id]:window.OcrClassificationCopy.family};window.ALevelExamSkillsConfig={storageKey:"narajos.ocr.module4.classification.learn.v1"};
