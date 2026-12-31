// Keep the lesson and its external fallback link usable independently of the player.
(() => {
  const resources = {
    "food-energy": {
      title: "What does a food calorie measure?",
      prompt: "Food labels show energy in kilojoules (kJ) and kilocalories (kcal). One kilocalorie is about 4.2 kJ. Watch the thermometer. Could two lunches supply the same energy but different amounts of protein?",
      link: "TED-Ed on YouTube · 0:51–1:05",
      video: { id: "VEQaH4LruUo", start: 51, end: 65, placement: "enrichment" }
    },
    "bile-route": {
      title: "Follow the route of bile",
      prompt: "Watch bile leave the gall bladder. Where does it go? Explain how the smaller fat droplets formed there give lipase more surface area to act on.",
      link: "TED-Ed on YouTube · 2:32–2:40",
      video: { id: "wbh3SjzydnQ", start: 152, end: 160, placement: "enrichment" }
    },
    "clotting-proteins": {
      title: "Which liver products help blood clot?",
      prompt: "Watch for two jobs of plasma proteins. Which job could explain easier bruising if a damaged liver makes fewer of those proteins?",
      link: "TED-Ed on YouTube · 2:06–2:13",
      video: { id: "wbh3SjzydnQ", start: 126, end: 133, placement: "enrichment" }
    },
    "diffusion-agar": {
      title: "Dyes spreading through agar jelly",
      prompt: "This time-lapse shows dyes spreading through dishes of agar jelly. The jelly does not flow, so the dyes spread by diffusion. Watch the timer and the edge of each coloured circle. What happens as time passes? Which dye spreads the furthest?",
      link: "Dr. E on YouTube · whole video, under 40 seconds",
      video: { id: "VZ1Y_ecT34M", placement: "enrichment" }
    },
    "limiting-balloons": {
      title: "Which flask makes the most gas?",
      prompt: "Baking soda (sodium hydrogencarbonate) reacts with vinegar (ethanoic acid) and makes carbon dioxide, which fills the balloons. Each flask has a different mass of baking soda. Compare the sizes of the balloons. If adding more baking soda makes no more gas, which reactant is the limiting reactant?",
      link: "chemistryinaminute on YouTube · whole video",
      video: { id: "nQ-uy2l5zCw", placement: "enrichment" }
    },
    "glow-sticks-temperature": {
      title: "Glow sticks in hot and cold water",
      prompt: "A chemical reaction makes the light in a glow stick. One glow stick is in cold water and one is in hot water. Which is brighter at first? Which goes dim first? Use the collisions between particles to explain why.",
      limit: "This is a teacher demonstration. Do not try it yourself.",
      link: "North Carolina School of Science and Mathematics on YouTube · whole video",
      video: { id: "cpWRf9xNJM8", placement: "enrichment" }
    },
    "cracking-paraffin": {
      title: "Cracking paraffin with a hot catalyst",
      prompt: "Liquid paraffin contains long-chain alkanes. Its vapour passes over hot pieces of pumice stone, which are the catalyst. Which part of the tube is heated the most? What is collected in the test tube?",
      limit: "This is a teacher demonstration. Do not try it yourself.",
      link: "Royal Society of Chemistry on YouTube · 3:13–4:14",
      video: { id: "ZYyKUePdC2Y", start: 193, end: 254, placement: "enrichment" }
    },
    "cracking-bromine-test": {
      title: "Testing the gas made by cracking",
      prompt: "Bromine water is shaken with gas collected from cracking paraffin. What happens to the colour of the bromine water? What does this show about the gas?",
      limit: "This is a teacher demonstration. Do not try it yourself.",
      link: "Royal Society of Chemistry on YouTube · 6:09–6:36",
      video: { id: "ZYyKUePdC2Y", start: 369, end: 396, placement: "enrichment" }
    },
    translation: {
      title: "Follow a tRNA through the ribosome",
      prompt: "Follow one tRNA as it enters and leaves. What pairs with the mRNA codon, and what becomes part of the growing polypeptide?",
      link: "yourgenome on YouTube · 1:48–2:20",
      video: { id: "gG7uCskUOrA", start: 108, end: 140, placement: "course" }
    },
    "neuron-action-potential": {
      title: "Optional simulation: Explore an action potential",
      prompt: "Select Potential Chart and Slow Motion, then select Stimulate Neuron. Which ions move during the rise and fall of the trace?",
      limit: "Sodium entry corresponds to the rising phase; potassium leaving contributes to the falling phase. The diagrams on this page show these ideas too. This simplified model does not show myelinated conduction or synapses. Some controls require a pointer; a larger screen or landscape view may help.",
      link: "Open PhET Neuron",
      href: "https://phet.colorado.edu/sims/html/neuron/latest/neuron_all.html"
    },
    "atom-symbol": {
      title: "Build two isotopes of hydrogen",
      prompt: "Choose Symbol. Add one proton and one electron to make hydrogen. Predict which number in its symbol will change when you add a neutron. Add it and check the mass number, atomic number and charge.",
      limit: "The shell diagram shows particle counts. The distances and particle sizes are out of scale.",
      link: "Build an Atom on PhET",
      href: "https://phet.colorado.edu/sims/html/build-an-atom/latest/build-an-atom_all.html"
    }
  };

  function player(resource) {
    const { id, start, end } = resource.video;
    const frame = document.createElement("iframe");
    // A resource without start and end times plays the whole video.
    const clip = end ? `start=${start}&end=${end}&` : "";
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?${clip}playsinline=1`;
    frame.title = resource.title + " · " + resource.link;
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.loading = "lazy";
    return frame;
  }

  customElements.define("lesson-media", class extends HTMLElement {
    connectedCallback() {
      if (this.firstElementChild) return;
      const resource = resources[this.getAttribute("resource")];
      if (!resource) return;
      const video = resource.video;
      const inline = video?.placement === "course";
      const panel = document.createElement(inline ? "section" : "details");
      const heading = document.createElement(inline ? "h3" : "summary");
      heading.textContent = video && !inline ? "Optional video · " + resource.title : resource.title;
      const prompt = document.createElement("p");
      prompt.textContent = resource.prompt;
      panel.append(heading, prompt);
      if (resource.limit) {
        const limit = document.createElement("p");
        limit.textContent = resource.limit;
        panel.append(limit);
      }
      if (video) {
        const slot = document.createElement("div");
        slot.className = "lesson-video";
        panel.append(slot);
        if (inline) slot.append(player(resource));
        else panel.addEventListener("toggle", () => {
          if (panel.open && !slot.firstChild) slot.append(player(resource));
          if (!panel.open) slot.replaceChildren();
        });
      }
      const link = document.createElement("a");
      link.href = video ? `https://www.youtube.com/watch?v=${video.id}` + (video.end ? `&t=${video.start}s` : "") : resource.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = resource.link + " (new tab)";
      link.setAttribute("aria-label", resource.title + " · " + link.textContent);
      const action = document.createElement("p");
      action.append(link);
      if (video?.end) {
        const end = `${Math.floor(video.end / 60)}:${String(video.end % 60).padStart(2, "0")}`;
        action.append(document.createTextNode(` Stop at ${end}; YouTube continues beyond the clip.`));
      }
      panel.append(action);
      this.append(panel);
    }
  });
})();
