// External providers are contacted only when a learner follows a link.
(() => {
  const resources = {
    "food-energy": {
      title: "What does a food calorie measure?",
      prompt: "Food labels show energy in kilojoules (kJ) and kilocalories (kcal). One kilocalorie is about 4.2 kJ. Watch the thermometer. Could two lunches supply the same energy but different amounts of protein?",
      link: "TED-Ed on YouTube · 0:51–1:05",
      href: "https://www.youtube.com/watch?v=VEQaH4LruUo&t=51s"
    },
    "bile-route": {
      title: "Follow the route of bile",
      prompt: "Watch bile leave the gall bladder. Where does it go? Explain how the smaller fat droplets formed there give lipase more surface area to act on.",
      link: "TED-Ed on YouTube · 2:32–2:40",
      href: "https://www.youtube.com/watch?v=wbh3SjzydnQ&t=152s"
    },
    "clotting-proteins": {
      title: "Which liver products help blood clot?",
      prompt: "Watch for two jobs of plasma proteins. Which job could explain easier bruising if a damaged liver makes fewer of those proteins?",
      link: "TED-Ed on YouTube · 2:06–2:13",
      href: "https://www.youtube.com/watch?v=wbh3SjzydnQ&t=126s"
    },
    translation: {
      title: "Follow a tRNA through the ribosome",
      prompt: "Follow one tRNA as it enters and leaves. What pairs with the mRNA codon, and what becomes part of the growing polypeptide?",
      link: "yourgenome on YouTube · 1:48–2:20",
      href: "https://www.youtube.com/watch?v=gG7uCskUOrA&t=108s"
    },
    "atom-symbol": {
      title: "Build two isotopes of hydrogen",
      prompt: "Choose Symbol. Add one proton and one electron to make hydrogen. Predict which number in its symbol will change when you add a neutron. Add it and check the mass number, atomic number and charge.",
      limit: "The shell diagram shows particle counts. The distances and particle sizes are out of scale.",
      link: "Build an Atom on PhET",
      href: "https://phet.colorado.edu/sims/html/build-an-atom/latest/build-an-atom_all.html"
    }
  };

  customElements.define("lesson-media", class extends HTMLElement {
    connectedCallback() {
      if (this.firstElementChild) return;
      const resource = resources[this.getAttribute("resource")];
      if (!resource) return;
      const details = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = resource.title;
      const prompt = document.createElement("p");
      prompt.textContent = resource.prompt;
      details.append(summary, prompt);
      if (resource.limit) {
        const limit = document.createElement("p");
        limit.textContent = resource.limit;
        details.append(limit);
      }
      const link = document.createElement("a");
      link.href = resource.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = resource.link + " (new tab)";
      link.setAttribute("aria-label", resource.title + " · " + link.textContent);
      const action = document.createElement("p");
      action.append(link);
      details.append(action);
      this.append(details);
    }
  });
})();
