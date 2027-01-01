/* F170 §1.1.1: compare cell organisation and interpret evidence for endosymbiosis. */
(function () {
  "use strict";
  const key = "f170/1.1.1.endosymbiosis";
  const lesson = {
    title: "Why do mitochondria have their own DNA?",
    takeHome: [
      "Most DNA in a human cell lies in the nucleus. A mitochondrion also has its own circular DNA.",
      "Mitochondrial ribosomes resemble bacterial ribosomes, and mitochondria divide from existing mitochondria. Both observations support bacterial ancestry.",
      "Many mitochondrial proteins are encoded in the nucleus and imported, so a mitochondrion depends on the cell."
    ],
    revision: 1,
    practice: "1.1.1",
    goal: "Use similarities and differences between human cells, bacteria and mitochondria to explain the endosymbiotic theory.",
    explain: [
      "A bacterial cell and a human cell both have a surface membrane, cytoplasm, DNA and ribosomes that make proteins. In a human cell, a nuclear envelope surrounds most of the DNA. In a bacterium, the main chromosome lies in a region of the cytoplasm without a nuclear envelope.",
      "Ribosomes also differ. Bacterial ribosomes are smaller (70S) than the ribosomes in the human cell's cytoplasm (80S). Ribosomes attached to rough endoplasmic reticulum belong to the cytoplasmic group. A mitochondrion contains its own distinct ribosomes, which share features with bacterial ribosomes."
    ]
  };
  window.KeystoneHumanLessons[key] = lesson;
  const kit = window.KeystoneHumanFlowKit.begin(key);
  const transfer = window.KeystoneHumanTeaching.written(
    "A student argues that a mitochondrion must be a free-living bacterium because it contains circular DNA. Use one further observation to explain why bacterial ancestry is plausible. Then explain one reason a present-day mitochondrion depends on its host cell.",
    ["Connect a second observation, such as bacterial features of mitochondrial ribosomes or division of existing mitochondria, to bacterial ancestry.", "Explain that many proteins needed by the mitochondrion are encoded by nuclear genes and imported into the organelle."],
    "Mitochondrial ribosomes share features with bacterial ribosomes, so the similarity extends beyond the shape of the DNA. This fits descent from a bacterium. Many proteins that the mitochondrion needs are made using instructions in the nucleus and imported. Its own DNA therefore does not give it all the instructions for independent life.",
    ["Which structures read the genetic instructions? Where are the instructions for many mitochondrial proteins stored?"]
  );
  kit.finish([
    {type: "input", key: "cells", heading: "Where are DNA and ribosomes found?", paragraphs: lesson.explain},
    {type: "input", key: "origin", heading: "How could a bacterium become an organelle?", paragraphs: [
      "The endosymbiotic theory proposes that a bacterium able to use oxygen in respiration came to live inside an ancestral cell. The association persisted as the cells divided. Over many generations the bacterium's descendants became mitochondria. The host gained a source of ATP from aerobic respiration.",
      "Consider the evidence in a human cell today. Its nuclear chromosomes are linear, but a mitochondrion has a small circular DNA molecule. Mitochondria also divide from existing mitochondria. Together with the ribosome evidence, these observations fit the proposal of bacterial ancestry.",
      "Most instructions for mitochondrial proteins now reside in the cell nucleus. The proteins are made on cytoplasmic ribosomes and imported. This explains how a mitochondrion can retain its own DNA yet depend on the rest of the cell."
    ]},
    {type: "ask", id: "evidence", q: kit.choice("evidence", "Compare", "Which observation is more informative about mitochondrial ancestry than simply finding proteins in a mitochondrion?", 1, [
      ["Its enzymes catalyse reactions during respiration.", "Enzymes occur throughout cells. Their presence alone says little about ancestry."],
      ["Its ribosomes resemble bacterial ribosomes.", ""],
      ["Its membrane controls the movement of substances.", "Many organelles regulate exchange across a membrane. That function alone gives little evidence for bacterial ancestry."]
    ], "The comparison identifies a specific similarity in the machinery for making proteins. That observation contributes evidence alongside the DNA and division patterns.", ["Which observation compares a particular structure with its bacterial counterpart?"], "Revisit the comparison of ribosomes.")},
    {type: "ask", id: "ancestry", heading: "Try it yourself", q: transfer},
    {type: "input", key: "peer-review", heading: "How are claims about ancestry checked?", paragraphs: [
      "Before a journal publishes a study, other scientists with relevant expertise can examine its methods, results and conclusions. This is peer review.",
      "Suppose a team claims that finding proteins in mitochondria establishes bacterial ancestry. A reviewer could point out that proteins occur in many cell structures and ask the team to narrow its conclusion. A published claim can still change as new evidence emerges."
    ]}
  ]);
})();
