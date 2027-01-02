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

  // One gear and one drop-down on every page (owner decision, 2 January 2027).
  // Courses add "Delete saved work"; GCSE also keeps its exam tier.
  const gearIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08a1.7 1.7 0 0 0-1.1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06a1.7 1.7 0 0 0 .34-1.88 1.7 1.7 0 0 0-1.56-1.03H3v-4h.08a1.7 1.7 0 0 0 1.55-1.1 1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06a1.7 1.7 0 0 0 1.88.34H9a1.7 1.7 0 0 0 1-1.56V3h4v.08a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06a1.7 1.7 0 0 0-.34 1.88V9c.25.62.85 1.02 1.52 1.03H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z"/></svg>';
  const path = window.location.pathname;
  const course = [["gcse", "gcse"], ["alevel", "alevel"], ["ks3", "ks3"], ["human-biology", "human"], ["ocr-biology-a", "ocr"]]
    .find(([folder]) => path.startsWith(`/${folder}/`))?.[1];
  const own = document.querySelector("#gear");
  const prototype = document.querySelector("header.ocr-prototype-head");
  const header = prototype
    || document.querySelector(".topbar .topbar-inner")
    || document.querySelector("header.top .top-inner, header.top .bar")
    // Slim banners, such as on the simulations: join the row that holds the home button.
    || document.querySelector(".narajos-home")?.parentElement
    || document.querySelector("body > header");
  const details = own || document.createElement("details");
  const summary = own ? own.querySelector("summary") : document.createElement("summary");
  const panel = own ? own.querySelector(".gearpanel") : document.createElement("div");
  details.classList.add("header-settings");
  details.classList.remove("settings");
  panel.classList.add("header-settings-panel");
  summary.setAttribute("aria-label", "Settings");
  summary.title = "Settings";
  // GCSE keeps its HT or FT badge beside the gear.
  summary.querySelector("svg")?.remove();
  summary.insertAdjacentHTML("beforeend", gearIcon);

  // Pages copied from the A-level app carry its controls in the footer.
  const appBox = document.querySelector("#setbox");
  const courseBox = document.querySelector(".narajos-footer .course-settings");
  if (own) {
    panel.querySelector("[data-overlay-settings]").append(label);
  } else {
    const heading = document.createElement("h2");
    heading.className = "header-settings-title";
    heading.textContent = "Settings";
    panel.append(heading, label);
    if (course === "alevel" && appBox) {
      // Keep the app's own delete button, confirmation and listeners.
      for (const child of [...appBox.children]) {
        if (child.tagName !== "SUMMARY" && !child.matches("[data-overlay-settings]")) panel.append(child);
      }
    } else if (course) {
      const remove = document.createElement("button");
      remove.type = "button";
      remove.dataset.clearCourse = course;
      remove.textContent = "Delete saved work for this course";
      const note = document.createElement("p");
      note.className = "header-settings-note";
      note.textContent = "Saved in this browser only.";
      panel.append(remove, note);
      if (!window.NarajosCourseData && !document.querySelector('script[src="/assets/course-data-reset.js"]')) {
        const script = document.createElement("script");
        script.src = "/assets/course-data-reset.js";
        document.head.append(script);
      }
    }
    details.append(summary, panel);
    const inRow = header && !prototype && header !== document.body;
    if (inRow) {
      header.classList.add("has-settings");
      header.append(details);
    } else {
      // Other banners keep their layout; the gear sits in the top corner.
      details.classList.add("header-settings-float");
      const host = header || document.body;
      host.classList.add(header ? "has-floating-settings" : "has-page-settings");
      host.append(details);
    }
  }
  // Other copies of the app still bind their own hidden buttons, so keep those in the page.
  if (course === "alevel") appBox?.remove();
  else if (appBox) appBox.hidden = true;
  courseBox?.remove();
  // The A-level app's old Settings page now opens the drop-down instead.
  function openFromAddress() {
    if (course !== "alevel" || window.location.hash !== "#settings") return;
    window.location.replace("#");
    window.setTimeout(() => { details.open = true; });
  }
  openFromAddress();
  window.addEventListener("hashchange", openFromAddress);

  // Match the page itself: some pages stay light when the device is in dark mode.
  function matchPage() {
    const value = getComputedStyle(document.body).backgroundColor;
    const [r, g, b, a = 1] = (value.match(/[\d.]+/g) || []).map(Number);
    const scale = value.startsWith("color(") ? 1 : 255;
    document.documentElement.classList.toggle("site-dark", a > 0 && (r + g + b) / (3 * scale) < 0.4);
  }
  matchPage();
  window.addEventListener("load", matchPage);
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", matchPage);
  details.addEventListener("toggle", matchPage);
  document.addEventListener("pointerdown", event => { if (!details.contains(event.target)) details.open = false; });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && details.open) { details.open = false; summary.focus(); }
  });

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
