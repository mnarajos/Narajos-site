(() => {
  "use strict";

  const key = "narajos-site-overlay-v1";
  const colours = {
    yellow: ["Yellow", "#ffe94a"],
    blue: ["Blue", "#a6d2ff"],
    green: ["Green", "#b5efa8"],
    pink: ["Pink", "#ffb3c7"],
    lilac: ["Lilac", "#d6bff0"],
  };

  function normalise(colour) {
    return Object.hasOwn(colours, colour) ? colour : "off";
  }

  function savedOverlay() {
    try {
      const current = localStorage.getItem(key);
      if (current !== null) return normalise(current);

      // Bring forward an A-level colour if it is still one of the site choices.
      const legacy = JSON.parse(localStorage.getItem("keystone-aqa-alevel-biology-v1"));
      const colour = normalise(legacy?.ov);
      if (legacy && "ov" in legacy) localStorage.setItem(key, colour);
      return colour;
    } catch (_) {
      return "off";
    }
  }

  const select = document.createElement("select");
  select.id = "site-coloured-overlay";
  select.append(new Option("Off", "off"));
  for (const [value, [label]] of Object.entries(colours)) {
    select.append(new Option(label, value));
  }
  const label = document.createElement("label");
  label.className = "site-overlay-control";
  label.append("Coloured overlay", select);

  function apply(value) {
    const colour = normalise(value);
    select.value = colour;
    const root = document.documentElement;
    if (colour === "off") {
      root.removeAttribute("data-coloured-overlay");
      root.style.removeProperty("--site-overlay-colour");
    } else {
      root.setAttribute("data-coloured-overlay", "");
      root.style.setProperty("--site-overlay-colour", colours[colour][1]);
    }
  }

  const settings = document.querySelector("[data-overlay-settings]");
  if (settings) {
    settings.append(label);
  } else {
    const footer = document.querySelector(".narajos-footer-links");
    if (footer) {
      const details = document.createElement("details");
      details.className = "site-overlay-settings";
      const summary = document.createElement("summary");
      summary.textContent = "Settings";
      const panel = document.createElement("div");
      panel.className = "site-overlay-panel";
      panel.append(label);
      details.append(summary, panel);
      footer.append(details);
    }
  }

  apply(savedOverlay());
  select.addEventListener("change", () => {
    apply(select.value);
    try { localStorage.setItem(key, select.value); } catch (_) { /* Apply on the current page. */ }
  });
  window.addEventListener("storage", event => {
    if (event.storageArea === localStorage && (event.key === key || event.key === null)) apply(event.newValue);
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) apply(savedOverlay());
  });
})();
