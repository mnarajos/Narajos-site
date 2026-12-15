// Where the looping animations (lesson-animation.js) appear in the Year 9 to
// Year 11 catch-up lessons. The earlier still diagrams stay in the repository.
//
// opening  Animations shown first in the lesson notes, above the still diagram.
// steps    Animations for a teaching step, by step number (first step is 0).
//          "replace" means the animation takes the place of that step's still
//          diagram, because it shows the same idea.
const placements = {
  // Active-site model: lock and key only. Induced fit is not in the GCSE
  // specification, so the two-model animation (enzyme-binding) is kept for
  // A-level and Human Biology. The still diagrams stay in the lesson.
  enzymes: { steps: { 0: { names: ["enzyme-lock-and-key"] } } },
  // The still membrane diagram stays: the first two steps and their questions
  // refer to its sides A and B. In the third step the animation replaces the
  // still diagram of a single plant cell.
  osmosis: {
    opening: ["osmosis-utube"],
    steps: { 2: { names: ["osmosis-plant-cells"], replace: true } }
  },
  // Movement across the gas exchange surface. The still comparison of a thin
  // and a thicker barrier stays, because the animation does not show thickness.
  "gas-exchange": { opening: ["gas-exchange-alveolus"] },
  // The first step contrasts diffusion with active transport. The animation
  // shows the diffusion half; the still comparison stays below it.
  "active-transport": { steps: { 0: { names: ["diffusion-solute"] } } },
  "parallel-circuits": {
    opening: ["circuit-parallel"],
    steps: { 2: { names: ["circuit-series"] } }
  },
  greenhouse: {
    opening: ["greenhouse-compare"],
    steps: { 0: { names: ["greenhouse-steps"], replace: true } }
  }
};

function animation(name) {
  const node = document.createElement("lesson-animation");
  node.setAttribute("resource", name);
  return node;
}

export function openingAnimations(id) {
  return (placements[id]?.opening || []).map(animation);
}

// Wrap each step's visual once, so the animation appears with that step.
export function addStepAnimations(lesson, id) {
  for (const [index, { names, replace }] of Object.entries(placements[id]?.steps || {})) {
    const step = lesson.steps[index];
    if (!step || step.animated) continue;
    const still = step.visual;
    step.animated = true;
    step.visual = () => {
      const group = document.createElement("div");
      group.append(...names.map(animation));
      if (still && !replace) group.append(still());
      return group;
    };
  }
}
