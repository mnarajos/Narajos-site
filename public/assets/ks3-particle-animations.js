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
  const frames = [];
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
    frames.push({still, image, base});
    const caption = document.createElement("figcaption");
    const title = document.createElement("strong");
    title.textContent = name;
    const note = document.createElement("span");
    note.textContent = description;
    caption.append(title, note);
    figure.append(picture, caption);
    group.append(figure);
  }
  let running = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const control = document.createElement("button");
  control.type = "button";
  // A small symbol in the corner of the last drawing; anything that moves by itself needs a way to pause it.
  control.className = "ks3-particle-control";
  const scope = names.length > 1 ? "solid" : names[0];
  function motion(active) {
    running = active;
    for (const {still, image, base} of frames) {
      const src = base + (running ? ".gif" : "-still.png");
      still.srcset = src;
      image.src = src;
    }
    control.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="${running ? "M6 5h4v14H6zM14 5h4v14h-4z" : "M8 5l11 7-11 7z"}"/></svg>`;
    control.setAttribute("aria-label", `${running ? "Pause" : "Play"} ${scope} animation`);
    control.title = running ? "Pause" : "Play";
  }
  control.addEventListener("click", () => motion(!running));
  motion(running);
  group.lastElementChild.append(control);
  const note = document.createElement("p");
  note.className = "ks3-particle-note";
  note.textContent = names.includes("liquid")
    ? "Model, not to scale. Liquids do not always move in this pattern."
    : names.length > 1 ? "Models, not to scale." : "Model, not to scale.";
  group.append(note);
  return group;
}
