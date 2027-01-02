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

  // Settings sit behind a gear in the top banner. Pages with no banner keep them in the footer.
  // GCSE and A-level apps already have their own Settings entrance with an overlay slot.
  const settings = document.querySelector("[data-overlay-settings]");
  const footerPanel = document.querySelector(".narajos-footer .course-settings");
  const header = document.querySelector(".topbar .topbar-inner")
    || document.querySelector("header.top .top-inner, header.top .bar")
    || document.querySelector("body > header:has(> .narajos-home)");
  if (settings) settings.append(label);
  if (header && (footerPanel || !settings)) {
    const details = document.createElement("details");
    details.className = "header-settings";
    const summary = document.createElement("summary");
    summary.setAttribute("aria-label", "Settings");
    summary.title = "Settings";
    summary.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08a1.7 1.7 0 0 0-1.1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06a1.7 1.7 0 0 0 .34-1.88 1.7 1.7 0 0 0-1.56-1.03H3v-4h.08a1.7 1.7 0 0 0 1.55-1.1 1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06a1.7 1.7 0 0 0 1.88.34H9a1.7 1.7 0 0 0 1-1.56V3h4v.08a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06a1.7 1.7 0 0 0-.34 1.88V9c.25.62.85 1.02 1.52 1.03H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z"/></svg>';
    const panel = document.createElement("div");
    panel.className = "header-settings-panel";
    const heading = document.createElement("p");
    heading.className = "header-settings-title";
    heading.textContent = "Settings";
    panel.append(heading);
    if (footerPanel) {
      // Move the course's own controls, keeping their event listeners.
      for (const child of [...footerPanel.children]) if (child.tagName !== "SUMMARY") panel.append(child);
      footerPanel.remove();
    }
    if (!settings && !panel.contains(label) && !panel.querySelector("[data-overlay-settings]")) panel.append(label);
    details.append(summary, panel);
    header.classList.add("has-settings");
    header.append(details);
    document.addEventListener("pointerdown", event => { if (!details.contains(event.target)) details.open = false; });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && details.open) { details.open = false; summary.focus(); }
    });
  } else if (!settings) {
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
