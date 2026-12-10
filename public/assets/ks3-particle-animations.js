const models = {
  "solid-cool": ["Cool solid", "Particles vibrate slowly around fixed positions in a regular arrangement."],
  "solid-warm": ["Warm solid", "Particles vibrate faster and with larger movements around their fixed positions than in the cool solid."],
  liquid: ["Liquid", "Particles remain close together while moving past one another. This makes the liquid difficult to compress."],
  gas: ["Gas", "Particles are spread out and move in different directions, colliding with each other and the container walls."]
};

// Stills are shown when the visitor requests reduced motion.
export function particleAnimations(names) {
  const group = document.createElement("div");
  group.className = "ks3-particle-models";
  if (names.length === 1) group.classList.add("ks3-particle-models-single");
  for (const file of names) {
    const [name, description] = models[file];
    const figure = document.createElement("figure");
    figure.className = "catchup-picture";
    const picture = document.createElement("picture");
    const still = document.createElement("source");
    const base = `/assets/ks3-diagrams/particles/${file}`;
    still.media = "(prefers-reduced-motion: reduce)";
    still.srcset = `${base}-still.png`;
    const image = document.createElement("img");
    image.className = "catchup-photo";
    image.width = 360;
    image.height = 360;
    image.src = `${base}.gif`;
    image.alt = `${name} particle model. ${description}`;
    picture.append(still, image);
    const caption = document.createElement("figcaption");
    const title = document.createElement("strong");
    title.textContent = name;
    const note = document.createElement("span");
    note.textContent = description;
    caption.append(title, note);
    figure.append(picture, caption);
    group.append(figure);
  }
  const note = document.createElement("p");
  note.className = "ks3-particle-note";
  note.textContent = names.includes("liquid")
    ? "This model shows circulation like gentle warming from below; liquids do not always move in this pattern. The model is not to scale, and the loop restarts."
    : "These are separate models, not one sample changing state. The drawings and speeds are not to scale, and the loops restart.";
  group.append(note);
  return group;
}
