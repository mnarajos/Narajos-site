/* Shared course search. Paths belong to the app that supplies each result. */
(function(){
  "use strict";
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function mount(container, options) {
    const panel = container.querySelector("[data-topic-finder]");
    if (!panel) return;
    const search = panel.querySelector("input");
    const chips = panel.querySelector("[data-finder-chips]");
    const filter = {value: ""};
    const feedback = panel.querySelector("[role=status]");
    const results = panel.querySelector("ul");
    // Paper, unit or year chips appear only once something has been typed.
    const chipButtons = [];
    function addChip(id, label) {
      const button = element("button", label, "study-finder-chip");
      button.type = "button";
      button.dataset.group = id;
      button.setAttribute("aria-pressed", id === "" ? "true" : "false");
      button.addEventListener("click", () => {
        filter.value = id;
        for (const other of chipButtons) other.setAttribute("aria-pressed", String(other === button));
        update();
      });
      chipButtons.push(button);
      chips.append(button);
    }
    if (options.groups.length > 1) {
      addChip("", "All");
      for (const group of options.groups) addChip(group.id, group.label);
    }

    function update() {
      const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      const group = filter.value;
      results.replaceChildren();
      chips.hidden = !terms.length || !chipButtons.length;
      if (!terms.length) {
        if (filter.value) {
          filter.value = "";
          for (const button of chipButtons) button.setAttribute("aria-pressed", String(button.dataset.group === ""));
        }
        feedback.textContent = "";
        return;
      }
      const entries = typeof options.entries === "function" ? options.entries() : options.entries;
      const matches = entries.filter(entry => {
        if (group && entry.group !== group && !entry.groups?.includes(group)) return false;
        if (entry.concept && !terms.length) return false;
        const words = [entry.title, entry.concept ? "" : entry.context, entry.keywords].join(" ").toLowerCase();
        return terms.every(term => words.includes(term));
      });
      matches.sort((a, b) => {
        const query = terms.join(" ");
        const score = (entry) => {
          const title = entry.title.toLowerCase();
          return (title === query ? 4 : title.startsWith(query) && query ? 2 : 0) + (entry.concept ? 1 : 0);
        };
        return score(b) - score(a);
      });
      const message = matches.length
        ? matches.length + (matches.length === 1 ? " result" : " results")
        : "No matching topics. Try a shorter keyword or change the filter.";
      if (feedback.textContent !== message) feedback.textContent = message;
      for (const entry of matches) {
        const item = element("li", "", "study-finder-result");
        item.append(element("small", entry.context), element("strong", entry.title));
        const actions = element("div", "", "study-finder-actions");
        for (const [label, href] of entry.actions) {
          const link = element("a", label);
          link.href = href;
          link.setAttribute("aria-label", label + ": " + entry.title);
          actions.append(link);
        }
        item.append(actions);
        results.append(item);
      }
    }

    search.addEventListener("input", update);
    panel.addEventListener("study-tier-change", update);
  }

  // The search sits at the top of a course's home page, directly under the site header.
  const markup = '<section class="study-finder" data-topic-finder aria-labelledby="study-find-heading">' +
    '<h2 id="study-find-heading" class="study-finder-heading">Find a topic</h2>' +
    '<label class="study-finder-search"><span class="study-finder-label">Topic or keyword</span>' +
    '<input type="search" placeholder="Search topics, e.g. enzymes or cells" autocomplete="off"></label>' +
    '<div class="study-finder-chips" data-finder-chips role="group" aria-label="Show results from" hidden></div>' +
    '<p role="status"></p><ul aria-label="Topic results"></ul>' + '</section>';
  const practiceTopics = {
    c1: [["distillation", "Simple distillation"]],
    c4: [["electrolysis", "Electrolysis in solution"]],
    p2: [["iv-circuit", "Measuring current and potential difference"]],
    b2: [["leaf", "Leaf structure and gas exchange"]],
    b6: [["inheritance", "Inheritance grids"]],
    a3: [["phloem", "The mass flow hypothesis"]],
    a6: [["synapse", "Synaptic transmission"], ["sarcomere", "Sliding filaments"], ["nephron", "The nephron"]]
  };

  function topicPractice(topicId, includeCatchup = true) {
    const activities = practiceTopics[topicId];
    const gcseCode = location.pathname === "/gcse/" && /^[bcp][1-9]0?$/.test(topicId);
    const catchup = gcseCode && includeCatchup ? '<p><a href="/science-catch-up/?topic=' + topicId +
      '">Catch up on this topic</a> · Guided explanation and practice</p>' : "";
    if (!activities || !document.head) return catchup;
    if (!document.querySelector('script[src="/assets/diagram-practice.js"]')) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "/assets/diagram-practice.css";
      const script = document.createElement("script");
      script.type = "module";
      script.src = "/assets/diagram-practice.js";
      document.head.append(css, script);
    }
    const requested = new URLSearchParams(location.search).get("activity");
    return catchup + activities.map(([id, title]) =>
      '<details class="topic-diagram-activity"' + (id === requested ? ' open' : '') + '><summary>' + title +
      ' · Diagram and questions</summary><diagram-practice topic="' + id + '"></diagram-practice></details>'
    ).join("");
  }

  window.NarajosTopicFinder = {markup, mount, topicPractice};
})();
