// Looping lesson animations: a silent MP4 with a still image, a visible
// Pause / Play control, and text that says what the animation shows.
// The video plays only while it is on screen and never plays for learners who
// prefer reduced motion until they press Play. The still image stays visible
// before the video loads, and if the video cannot load.
(() => {
  const base = "/assets/animations/";

  // width and height match the video, so the page does not jump as it loads.
  const animations = {
    "diffusion-gas": {
      width: 800, height: 450,
      title: "Diffusion of a gas",
      caption: "Gas particles move randomly. Overall, more move from the higher concentration to the lower concentration, until the gas is evenly spread.",
      description: "A box of gas particles. At the start, most particles are on the left, where the concentration is higher. The particles move randomly, and more of them move to the right than to the left. A label shows the net movement from left to right. At the end the particles are evenly spread and the label says equilibrium reached."
    },
    "diffusion-solute": {
      width: 800, height: 450,
      title: "Diffusion of a dissolved substance",
      caption: "Dissolved particles move randomly among the water molecules. Overall, more move from the higher concentration to the lower concentration, until they are evenly spread.",
      description: "A tank of water molecules with dissolved particles. At the start, most dissolved particles are on the left, where the concentration is higher. They move randomly, and more move to the right than to the left. At the end the dissolved particles are evenly spread and the label says equilibrium reached."
    },
    "diffusion-oxygen-cell": {
      width: 800, height: 450,
      title: "Oxygen diffusing out of a plant cell",
      caption: "In the light, chloroplasts release oxygen faster than mitochondria use it. Oxygen diffuses out of the cell, from a higher to a lower concentration.",
      description: "A labelled plant cell with a cell wall, cell membrane, chloroplasts and mitochondria. Oxygen particles are made by the chloroplasts, so the concentration inside the cell is higher than outside. Oxygen particles move out through the cell membrane and the cell wall. Arrows show the net movement out of the cell."
    },
    "gas-exchange-alveolus": {
      width: 720, height: 648,
      title: "Gas exchange in an alveolus",
      caption: "Breathing keeps oxygen high and carbon dioxide low in the alveolus. So oxygen diffuses into the blood and carbon dioxide diffuses out. Nitrogen is not shown.",
      description: "An alveolus at the end of a bronchiole, touching a capillary. Air containing oxygen flows in and air containing carbon dioxide flows out as the person breathes. Oxygen moves from the alveolus into the blood and is taken up by red blood cells. Carbon dioxide moves from the blood into the alveolus."
    },
    "osmosis-utube": {
      width: 800, height: 450,
      title: "Osmosis across a partially permeable membrane",
      caption: "Water moves both ways through the partially permeable membrane, but more moves from the higher to the lower water concentration. Solute particles cannot pass through.",
      description: "A U-tube with a partially permeable membrane across the bottom. A dilute solution is on the left and a more concentrated solution is on the right. Water molecules cross the membrane in both directions, with more moving from left to right. The liquid level falls on the left and rises on the right until equilibrium is reached."
    },
    "osmosis-red-blood-cells": {
      width: 800, height: 450,
      title: "Red blood cells in three solutions",
      caption: "Water moves across the cell membrane by osmosis. A red blood cell shrinks in a lower water concentration and bursts in a higher one, because animal cells have no cell wall.",
      description: "Three beakers each contain a red blood cell. In the left beaker the water concentration outside is lower, so water leaves and the cell shrinks and becomes spiky. In the middle beaker the concentrations are equal and nothing changes. In the right beaker the water concentration outside is higher, so water enters and the cell swells and bursts."
    },
    "osmosis-plant-cells": {
      width: 800, height: 450,
      title: "Plant cells in three solutions",
      caption: "In a lower water concentration, a plant cell loses water and the membrane pulls away from the cell wall. In a higher one, it gains water and becomes firm. The cell wall stops it bursting.",
      description: "Three beakers each contain a plant cell with a cell wall. In the left beaker the water concentration outside is lower, so water leaves, the cell goes soft and the membrane pulls away from the wall. In the middle beaker the concentrations are equal and nothing changes. In the right beaker the water concentration outside is higher, so water enters and the cell becomes firm. The cell wall stops it bursting."
    },
    "current-metal-wire": {
      width: 800, height: 450,
      title: "Electrons in a metal wire",
      caption: "A metal has delocalised electrons that move randomly between positive ions. With a potential difference, more electrons move towards the positive end. This flow of charge is an electric current.",
      description: "A close-up of a metal wire showing positive metal ions in a regular pattern with delocalised electrons moving randomly between them. First there is no potential difference, so there is no net flow. Then a potential difference is applied, and more electrons move towards the positive end, which is a net flow of charge. Then the potential difference is reversed and the net flow reverses."
    },
    "circuit-single": {
      width: 800, height: 450,
      title: "A simple circuit with a switch",
      caption: "When the switch is closed, charge flows round the whole circuit at once. Energy from the cell's store is transferred to the lamp. When it is open, no current flows.",
      description: "A circuit with a cell, a lamp and a switch, and a small circuit diagram of the same circuit. With the switch closed, charges move round the whole loop at the same time and the lamp lights. The bar showing the cell's energy store goes down. With the switch open, the charges stop, the lamp is off and the bar stays the same."
    },
    "circuit-series": {
      width: 800, height: 500,
      title: "One lamp compared with two lamps in series",
      caption: "Two lamps in series make the current smaller than with one lamp. The same current flows through both, so they are dimmer and the cell's energy store empties more slowly.",
      description: "Two circuits side by side with identical cells. The left circuit has one lamp. The right circuit has two lamps in series. With the switches closed, the charges in the right circuit move more slowly and both lamps are dimmer. The cell's energy store bar goes down more slowly on the right. With the switches open, no current flows in either circuit."
    },
    "circuit-parallel": {
      width: 800, height: 612,
      title: "One lamp compared with two lamps in parallel",
      caption: "Each lamp in parallel has its own branch and is as bright as a single lamp. The cell supplies a larger current, so its energy store empties faster.",
      description: "Two circuits side by side with identical cells. The left circuit has one lamp. The right circuit has two lamps in parallel, each on its own branch. With the switches closed, both lamps on the right are as bright as the single lamp, and the main wire carries a larger current. The cell's energy store bar goes down faster on the right. With the switches open, no current flows in either circuit."
    },
    "greenhouse-steps": {
      width: 800, height: 500,
      title: "The greenhouse effect in steps",
      caption: "Sunlight warms the surface. The surface gives off infrared radiation. Greenhouse gases absorb some of it and re-emit it in all directions, so the atmosphere and the surface warm up.",
      description: "The Sun above an atmosphere containing greenhouse gas molecules and other gas molecules, above the Earth's surface. Step by step: sunlight passes through the atmosphere, the surface absorbs it and warms, the warm surface gives off infrared radiation, greenhouse gas molecules absorb some of the infrared, and they re-emit it in all directions. Some returns to the surface. The atmosphere and the surface warm up."
    },
    "greenhouse-compare": {
      width: 800, height: 500,
      title: "Earth with and without greenhouse gases",
      caption: "With greenhouse gases, more of the infrared from the surface is absorbed and re-emitted. So the temperature rises further than without them.",
      description: "Two side-by-side models share one Sun. The left has greenhouse gases in the air. The right has only other gases. Sunlight reaches the surface in both and the surface gives off infrared. On the left, greenhouse gases absorb and re-emit much of the infrared, so the thermometer keeps rising. On the right, most infrared escapes, so the thermometer rises a little and then stops."
    }
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let counter = 0;

  customElements.define("lesson-animation", class extends HTMLElement {
    connectedCallback() {
      if (this.firstElementChild) return;
      const name = this.getAttribute("resource");
      const info = animations[name];
      if (!info) return;
      const id = "lesson-animation-" + (++counter);

      const figure = document.createElement("figure");
      figure.className = "lesson-animation";

      // The wrapper is the accessible picture. The video inside is decoration.
      const picture = document.createElement("div");
      picture.className = "lesson-animation-picture";
      picture.setAttribute("role", "img");
      picture.setAttribute("aria-label", info.title + ". " + info.description);
      picture.style.aspectRatio = info.width + " / " + info.height;
      const video = document.createElement("video");
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "none";
      video.width = info.width;
      video.height = info.height;
      video.poster = base + name + "-poster.png";
      video.setAttribute("aria-hidden", "true");
      video.disablePictureInPicture = true;
      video.disableRemotePlayback = true;
      picture.append(video);

      const bar = document.createElement("div");
      bar.className = "lesson-animation-bar";
      const caption = document.createElement("figcaption");
      caption.id = id + "-caption";
      caption.textContent = info.caption;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "learning-secondary lesson-animation-toggle";
      button.setAttribute("aria-describedby", caption.id);
      bar.append(button, caption);
      figure.append(picture, bar);
      this.append(figure);

      let userPaused = reduced.matches;
      let visible = false;
      let loaded = false;
      let failed = false;

      const show = () => {
        const playing = !video.paused;
        button.textContent = playing ? "Pause animation" : "Play animation";
        button.setAttribute("aria-label", (playing ? "Pause animation: " : "Play animation: ") + info.title);
        figure.classList.toggle("is-playing", playing);
      };
      const load = () => {
        if (loaded) return;
        loaded = true;
        video.preload = "metadata";
        video.src = base + name + ".mp4";
      };
      const sync = () => {
        if (failed) return;
        const wanted = visible && !userPaused && !document.hidden;
        if (wanted) {
          load();
          const promise = video.play();
          // If the browser refuses to play, show Play and let the learner choose.
          if (promise) promise.catch(() => { userPaused = true; show(); });
        } else if (!video.paused) video.pause();
        show();
      };

      button.addEventListener("click", () => {
        userPaused = !video.paused;
        if (!userPaused) { visible = true; load(); }
        sync();
      });
      video.addEventListener("play", show);
      video.addEventListener("pause", show);
      video.addEventListener("error", () => {
        failed = true;
        button.hidden = true;
        figure.classList.add("is-still");
      });

      const observer = "IntersectionObserver" in window
        ? new IntersectionObserver(entries => {
          visible = entries.some(entry => entry.isIntersecting);
          // Fetch the file shortly before it scrolls into view, unless the
          // learner has not asked for motion. Then the still image stays.
          if (visible && !userPaused) load();
          sync();
        }, { rootMargin: "200px 0px", threshold: 0.25 })
        : null;
      if (observer) observer.observe(picture);
      else { visible = true; sync(); }
      document.addEventListener("visibilitychange", sync);
      reduced.addEventListener("change", () => { if (reduced.matches) { userPaused = true; sync(); } });
      this.cleanup = () => { observer?.disconnect(); document.removeEventListener("visibilitychange", sync); };
      show();
    }

    disconnectedCallback() { this.cleanup?.(); }
  });
})();
