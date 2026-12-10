// Each GIF is deliberately started by the learner; the still image is also
// used when a learner stops a model or closes the comparison.
export function particleAnimations() {
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = "Watch particle motion";
  const intro = document.createElement("p");
  intro.textContent = "Choose a model to see how its particles move. These are separate examples, not one sample changing state. The liquid model shows an example of circulation, like gentle warming from below; not all liquids circulate in this pattern. The drawings and speeds are not to scale, and the loops restart.";
  const grid = document.createElement("div");
  grid.className = "catchup-model-grid";
  const models = [
    ["solid-cool", "Cool solid", "Particles vibrate around fixed positions in a regular arrangement."],
    ["solid-warm", "Warm solid", "Particles vibrate faster and with larger movements around their fixed positions than in the cool solid."],
    ["liquid", "Liquid", "Particles remain close together while moving past one another. This makes the liquid difficult to compress."],
    ["gas", "Gas", "Particles are spread out and move in different directions, colliding with each other and the container walls."]
  ];
  const stops = [];
  for (const [file, name, description] of models) {
    const figure = document.createElement("figure");
    figure.className = "catchup-picture";
    const image = document.createElement("img");
    image.className = "catchup-photo";
    image.width = 360;
    image.height = 360;
    image.loading = "lazy";
    image.alt = `${name} particle model. ${description}`;
    const base = `/assets/ks3-diagrams/particles/${file}`;
    image.src = `${base}-still.png`;
    const caption = document.createElement("figcaption");
    const title = document.createElement("strong");
    title.textContent = name;
    const note = document.createElement("span");
    note.textContent = description;
    caption.append(title, note);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "school-secondary";
    let playing = false;
    const setPlaying = value => {
      playing = value;
      image.src = `${base}${playing ? ".gif" : "-still.png"}`;
      button.textContent = `${playing ? "Stop" : "Play"} ${name.toLowerCase()}`;
    };
    setPlaying(false);
    button.addEventListener("click", () => setPlaying(!playing));
    stops.push(() => setPlaying(false));
    figure.append(image, caption, button);
    grid.append(figure);
  }
  details.addEventListener("toggle", () => { if (!details.open) stops.forEach(stop => stop()); });
  details.append(summary, intro, grid);
  return details;
}
