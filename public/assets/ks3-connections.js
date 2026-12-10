const connections = {
  "fair-tests": {
    recall: ["Think of a running race. Why must everyone start from the same line?"],
    next: ["photosynthesis", "Use the idea of changing one factor at a time when you investigate a leaf in different light."]
  },
  cells: {
    recall: ["What can a microscope show that your eyes alone cannot?"],
    next: ["the-body", "Follow oxygen from the air to cells in a working muscle."]
  },
  "states-of-matter": {
    recall: ["Ice melts and then freezes again. Is it still water the whole time?"],
    next: ["atoms-and-compounds", "Keep using particle pictures. The next step is to read what the different particles are made of."]
  },
  "atoms-and-compounds": {
    recall: ["In a particle picture, what does each circle stand for?", "states-of-matter"],
    next: ["chemical-reactions", "Use the same atom model to explain where the mass goes in a reaction."]
  },
  forces: {
    recall: ["Which way does a push act? Which way does a pull act?"],
    next: ["balanced-moments", "Use the size and direction of a force to explain how it can turn a seesaw."]
  },
  "the-body": {
    recall: ["What do living cells need to keep working?", "cells"],
    next: ["respiration", "Find out what the cells do with the oxygen when it arrives."]
  },
  "energy-transfers": {
    recall: ["What does a lamp give out besides light?"],
    next: ["work-done", "Connect energy transfer to a force moving an object."]
  },
  reproduction: {
    recall: ["What is found inside the nucleus of a cell?", "cells"],
    next: ["adaptation", "Use the idea of offspring to explain how inherited features can become more common."]
  },
  "acids-and-alkalis": {
    recall: ["How can a measurement help you compare two samples fairly?", "fair-tests"],
    next: ["chemical-reactions", "Use another example to see how a measurement helps explain a reaction."]
  },
  "chemical-reactions": {
    recall: ["What are elements and compounds made of?", "atoms-and-compounds"],
    next: ["metals", "Use evidence of new substances to compare the reactivity of metals."]
  },
  "light-and-sound": {
    recall: ["Air is made of particles. Does empty space contain any particles?", "states-of-matter"],
    next: ["space", "Use the fact that light crosses empty space to explain why one side of Earth is lit."]
  },
  space: {
    recall: ["What happens to light when a solid object blocks it?", "light-and-sound"]
  },
  "health-and-lifestyle": {
    recall: ["How does oxygen get from your lungs to your muscle cells?", "the-body"],
    next: ["respiration", "Find out how cells use a sugar from food to transfer energy."]
  },
  "periodic-table": {
    recall: ["What is an element made of?", "atoms-and-compounds"],
    next: ["metals", "See how a reaction can give evidence about the properties of a metal."]
  },
  particles: {
    recall: ["How are gas particles arranged, and how do they move?", "states-of-matter"],
    next: ["journey-speed", "Compare how far moving objects travel in the same amount of time."]
  },
  adaptation: {
    recall: ["Name a feature that offspring can inherit from their parents.", "reproduction"]
  },
  "separating-techniques": {
    recall: ["What is the difference between a pure substance and a mixture?", "atoms-and-compounds"]
  },
  "work-done": {
    recall: ["What is a force, and what unit is it measured in?", "forces"]
  },
  respiration: {
    recall: ["Which gas do muscle cells need from the blood?", "the-body"],
    next: ["photosynthesis", "Compare what a leaf cell makes in photosynthesis with what its cells use in respiration."]
  },
  "earth-structure": {
    recall: ["What happens to a liquid when it cools enough?", "states-of-matter"]
  },
  photosynthesis: {
    recall: ["Which structures in a leaf cell are green?", "cells"]
  },
  electricity: {
    recall: ["What energy transfers does a working lamp make?", "energy-transfers"]
  },
  metals: {
    recall: ["What evidence shows that a chemical reaction has happened?", "chemical-reactions"]
  },
  "journey-speed": {
    recall: ["Why must you keep some things the same when you compare two results?", "fair-tests"]
  },
  "balanced-moments": {
    recall: ["What happens to an object when two unequal forces act on it in opposite directions?", "forces"]
  }
};

const specialPaths = { cells: "/ks3/cells/", particles: "/ks3/particles/", adaptation: "/ks3/adaptation/" };

const names = {
  "fair-tests": "Science Skills",
  cells: "Cells",
  "states-of-matter": "Particles and their Behaviour",
  "atoms-and-compounds": "Atoms, Elements, and Compounds",
  forces: "Forces",
  "the-body": "The Body",
  "energy-transfers": "Energy transfers",
  reproduction: "Human and Plant Reproduction",
  "chemical-reactions": "Types of Reaction",
  "light-and-sound": "Light and Sound",
  space: "Space",
  "work-done": "Work done",
  respiration: "Respiration",
  photosynthesis: "Photosynthesis",
  metals: "Metals and their Reactions",
  "journey-speed": "Speed",
  "balanced-moments": "Moments",
  adaptation: "Adaptation and Inheritance"
};

function topicLink(id, label) {
  const link = document.createElement("a");
  link.href = specialPaths[id] || "/ks3/lesson/?topic=" + id;
  link.textContent = label + names[id];
  return link;
}

export function recallFor(id) {
  const [prompt, earlier] = connections[id].recall;
  const note = document.createElement("p");
  note.className = "ks3-connection";
  const heading = document.createElement("strong");
  heading.textContent = "Think back: ";
  note.append(heading, prompt);
  if (earlier) note.append(" ", topicLink(earlier, "Revisit "));
  return note;
}

export function linkForward(id) {
  const next = connections[id].next;
  if (!next) return null;
  const [target, why] = next;
  const note = document.createElement("p");
  note.className = "ks3-connection";
  note.append(topicLink(target, "Continue to "), " · " + why);
  return note;
}

for (const placeholder of document.querySelectorAll("[data-ks3-recall]")) {
  placeholder.replaceWith(recallFor(placeholder.dataset.ks3Recall));
}
for (const placeholder of document.querySelectorAll("[data-ks3-next]")) {
  const link = linkForward(placeholder.dataset.ks3Next);
  if (link) placeholder.replaceWith(link);
}
