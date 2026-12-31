(function () {
  "use strict";

  let nextId = 0;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function button(className, text) {
    const node = element("button", className, text);
    node.type = "button";
    return node;
  }

  function searchText(value) {
    return value.toLocaleLowerCase("en-GB").replace(/[‐‑–—]/g, "-").replace(/’/g, "'").replace(/\s+/g, " ").trim();
  }

  function create({ main, onLookup, onPreferenceChange, searchLabel = "Find a biology term" }) {
    const id = "vocabulary-help-" + ++nextId;
    const wide = window.matchMedia("(min-width: 64rem)");
    const layout = element("div", "vocabulary-layout");
    const toolbar = element("div", "vocabulary-toolbar");
    const openButton = button("vocabulary-control vocabulary-open", "Glossary");
    openButton.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="vertical-align:middle;margin-right:.4em"><path d="M12 5v15M3 4c3-1 6-1 9 1 3-2 6-2 9-1v15c-3-1-6-1-9 1-3-2-6-2-9-1z"/></svg>');
    const panel = element("dialog", "vocabulary-panel");
    const header = element("div", "vocabulary-panel-header");
    const heading = element("h2", "", "Glossary");
    const dismiss = button("vocabulary-control vocabulary-dismiss", "Close");
    const lookup = element("div", "vocabulary-lookup");
    const detail = element("div", "vocabulary-detail");
    // The Dictionary page is shared by every course; the link opens it on this course's terms.
    const relatedLookup = element("a", "vocabulary-control vocabulary-lookup-again", "Dictionary");
    const dictionaryCourse = { "course-ks3": "ks3", "course-gcse": "gcse", "course-alevel": "alevel-biology", "course-human-biology": "aaq" };
    const courseClass = Object.keys(dictionaryCourse).find(name => document.body.classList.contains(name));
    relatedLookup.href = "/dictionary/" + (courseClass ? "?course=" + dictionaryCourse[courseClass] : "");
    let lookupEntries = [];
    let restrictedLookup = false;
    let resultKey;
    let preference = "auto";
    let origin;
    let mode;
    let dock;

    heading.id = id + "-title";
    heading.tabIndex = -1;
    panel.id = id;
    panel.setAttribute("data-word-help-ignore", "");
    panel.setAttribute("aria-labelledby", heading.id);
    openButton.setAttribute("aria-controls", id);
    openButton.setAttribute("aria-haspopup", "dialog");
    openButton.setAttribute("aria-expanded", "false");
    dismiss.setAttribute("aria-label", "Close word help");
    toolbar.hidden = true;
    toolbar.append(openButton);
    header.append(heading, dismiss);

    const searchForm = element("form", "vocabulary-search-form");
    searchForm.setAttribute("role", "search");
    searchForm.setAttribute("aria-label", "Glossary");
    const searchLabelElement = element("label", "", searchLabel);
    const search = element("input", "vocabulary-search");
    search.type = "search";
    search.id = id + "-search";
    search.autocomplete = "off";
    searchLabelElement.htmlFor = search.id;
    searchForm.append(searchLabelElement, search);
    const summary = element("p", "vocabulary-search-summary");
    summary.setAttribute("aria-live", "polite");
    const results = element("ul", "vocabulary-results");

    const settings = element("div", "vocabulary-settings");
    const moreLabel = element("label", "", "More word help");
    const more = element("input", "");
    more.type = "checkbox";
    const preferenceStatus = element("span", "vocabulary-preference-status");
    preferenceStatus.id = id + "-preference-status";
    more.setAttribute("aria-describedby", preferenceStatus.id);
    moreLabel.prepend(more);
    const reset = button("vocabulary-control vocabulary-reset", "Use activity default");
    settings.append(moreLabel, preferenceStatus, reset);
    lookup.append(settings, searchForm, summary, results);
    panel.append(header, lookup, detail, relatedLookup);
    main.before(layout);
    layout.append(toolbar, main, panel);

    const siteHeader = document.querySelector("header.top");
    if (siteHeader && "ResizeObserver" in window) {
      const setStickyTop = () => layout.style.setProperty(
        "--vocabulary-sticky-top", siteHeader.offsetHeight + "px"
      );
      setStickyTop();
      new ResizeObserver(setStickyTop).observe(siteHeader);
    }

    const viewport = window.visualViewport;
    function fitSheet() {
      if (!viewport || !panel.open || !panel.hasAttribute("data-modal")) return;
      // The on-screen keyboard can shrink the visual viewport without resizing the page.
      const gap = document.documentElement.clientHeight - viewport.height - viewport.offsetTop;
      panel.style.setProperty("--vocabulary-sheet-gap", Math.max(0, gap) + "px");
      panel.style.setProperty("--vocabulary-sheet-height", Math.floor(viewport.height * .72) + "px");
    }
    viewport?.addEventListener("resize", fitSheet);
    viewport?.addEventListener("scroll", fitSheet);

    function setOrigin(target) {
      origin?.setAttribute("aria-expanded", "false");
      origin = target && !panel.contains(target) ? target : origin?.isConnected ? origin : openButton;
      origin.setAttribute("aria-expanded", "true");
      openButton.setAttribute("aria-expanded", "true");
    }

    function open(target, focus) {
      setOrigin(target);
      if (!panel.open) {
        const x = window.scrollX;
        const y = window.scrollY;
        const parentModal = origin.closest("dialog:modal");
        const modal = !wide.matches;
        if (parentModal && !modal) {
          dock = parentModal;
          dock.setAttribute("data-vocabulary-dock", "");
          panel.setAttribute("data-docked", "");
          dock.prepend(panel);
        }
        panel.toggleAttribute("data-modal", modal);
        if (modal) panel.showModal();
        else panel.show();
        fitSheet();
        if (window.scrollX !== x || window.scrollY !== y) window.scrollTo(x, y);
      }
      panel.scrollTop = 0;
      focus.focus({ preventScroll: true });
    }

    function close({ restoreFocus = true } = {}) {
      if (!panel.open) return;
      const x = window.scrollX;
      const y = window.scrollY;
      const target = origin?.isConnected ? origin : openButton;
      panel.close();
      if (dock) {
        dock.removeAttribute("data-vocabulary-dock");
        panel.removeAttribute("data-docked");
        layout.append(panel);
        dock = undefined;
      }
      panel.removeAttribute("data-modal");
      panel.style.removeProperty("--vocabulary-sheet-gap");
      panel.style.removeProperty("--vocabulary-sheet-height");
      origin?.setAttribute("aria-expanded", "false");
      openButton.setAttribute("aria-expanded", "false");
      origin = undefined;
      if (restoreFocus && !toolbar.hidden) target.focus({ preventScroll: true });
      if (window.scrollX !== x || window.scrollY !== y) window.scrollTo(x, y);
    }

    function updateResults() {
      const query = searchText(search.value);
      const matches = [];
      for (const item of lookupEntries) {
        const { entry = item, termOnly } = item;
        const title = entry.lookupLabel || entry.term;
        const names = termOnly
          ? [title, entry.term]
          : [title, entry.term, ...(entry.variants || []), ...(entry.synonyms || [])];
        const normalized = names.map(searchText);
        if (!query || normalized.some(name => name.includes(query))) {
          const rank = normalized.includes(query) ? 0
            : normalized.some(name => name.startsWith(query)) ? 1 : 2;
          matches.push({ entry, title, rank });
        }
      }
      if (query) matches.sort((a, b) => a.rank - b.rank || a.title.localeCompare(b.title, "en-GB"));
      const shown = matches.slice(0, 8);
      const key = JSON.stringify(shown.map(({ entry, title }) => [entry.id, title]));
      if (key !== resultKey) {
        resultKey = key;
        results.replaceChildren(...shown.map(({ entry, title }) => {
          const listItem = element("li", "");
          const control = button("vocabulary-control vocabulary-result", title);
          control.addEventListener("click", () => onLookup(entry, { origin: control }));
          listItem.append(control);
          return listItem;
        }));
      }
      const status = !query ? (restrictedLookup ? "Glossary is limited for this question." : "Search by term or synonym.")
        : !matches.length ? (restrictedLookup ? "No matching terms available for this question." : "No reviewed terms found.")
        : matches.length > shown.length ? "Showing " + shown.length + " matches. Keep typing to narrow your search."
        : matches.length + (matches.length === 1 ? " match." : " matches.");
      if (summary.textContent !== status) summary.textContent = status;
    }

    function setMode(nextMode, title) {
      mode = nextMode;
      heading.textContent = title;
      lookup.hidden = mode !== "lookup";
      detail.hidden = mode === "lookup";
      relatedLookup.hidden = mode === "lookup";
    }

    function showLookup(target) {
      setMode("lookup", "Glossary");
      updateResults();
      // Focus the heading on narrow screens so the keyboard opens only when requested.
      open(target, wide.matches ? search : heading);
    }

    function showDefinition(entry, { origin: target, excerpt } = {}) {
      setMode("definition", entry.lookupLabel || entry.term);
      detail.replaceChildren(element("p", "vocabulary-meaning", entry.meaning));
      if (entry.here) detail.append(element("p", "vocabulary-context", entry.here));
      if (entry.example) detail.append(element("p", "vocabulary-example", entry.example));
      if (entry.picture) {
        // The picture list loads the first time a definition opens. A word without a picture shows nothing.
        const place = element("span", "vocabulary-picture-place");
        detail.append(place);
        import("/assets/keyword-pictures.js").then(({ keywordPicture }) => {
          const figure = keywordPicture(entry.id);
          if (figure) place.replaceWith(figure);
          else place.remove();
        }).catch(() => place.remove());
      }
      if (entry.dictionaryCard) {
        const [id, course] = entry.dictionaryCard;
        const action = button("vocabulary-control vocabulary-flashcard", "Add to flashcards");
        const setLabel = text => {
          const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          icon.setAttribute("viewBox", "0 0 24 24");
          icon.setAttribute("width", "18");
          icon.setAttribute("height", "18");
          icon.setAttribute("fill", "none");
          icon.setAttribute("stroke", "currentColor");
          icon.setAttribute("stroke-width", "1.5");
          icon.setAttribute("stroke-linecap", "round");
          icon.setAttribute("stroke-linejoin", "round");
          icon.setAttribute("aria-hidden", "true");
          icon.setAttribute("focusable", "false");
          icon.innerHTML = '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5V5.5"/><path d="M8.5 7h7M8.5 10h4"/><circle cx="14" cy="14.2" r="2.6"/><path d="M16 16.2l2.2 2.2"/>';
          icon.style.flex = "none";
          icon.style.marginInlineEnd = ".45rem";
          action.replaceChildren(icon, text);
        };
        setLabel("Add to flashcards");
        const status = element("p", "vocabulary-context");
        status.setAttribute("role", "status");
        try {
          const key = "narajos-dictionary-cards-v1";
          const raw = localStorage.getItem(key);
          const saved = raw ? JSON.parse(raw) : { version: 1, cards: [] };
          if (saved.version !== 1 || !Array.isArray(saved.cards)) throw new Error("Invalid saved data");
          const existing = saved.cards.some(card => card.id === id && card.course === course);
          setLabel(existing ? "Remove from flashcards" : "Add to flashcards");
          action.addEventListener("click", async () => {
            const shouldAdd = action.textContent === "Add to flashcards";
            action.disabled = true;
            try {
              const storage = await import("/assets/dictionary-storage.js");
              const result = await storage.change(cards => {
                const index = cards.findIndex(card => card.id === id && card.course === course);
                if (shouldAdd && index < 0) cards.push({ id, course });
                else if (!shouldAdd && index >= 0) cards.splice(index, 1);
                else return false;
              });
              const present = result.cards.some(card => card.id === id && card.course === course);
              setLabel(present ? "Remove from flashcards" : "Add to flashcards");
              status.textContent = present ? "Flashcard saved on this device." : "Flashcard removed.";
            } catch (_) { status.textContent = "Flashcard could not be saved on this device."; }
            finally { action.disabled = false; }
          });
          detail.append(action, status);
        } catch (_) { status.textContent = "Flashcards are unavailable on this device."; detail.append(status); }
      }
      // The sentence the pupil tapped is not repeated here; it is still on the page.
      if (entry.catchup) {
        const link = element("a", "vocabulary-control vocabulary-catchup", "Open lesson");
        link.href = entry.catchup;
        detail.append(link);
      }
      open(target, heading);
    }

    function showRestriction({ title, message, actionLabel, onAction }, { origin: target } = {}) {
      setMode("restriction", title);
      detail.replaceChildren(element("p", "vocabulary-meaning", message));
      if (actionLabel && onAction) {
        const reveal = button("vocabulary-control vocabulary-reveal", actionLabel);
        reveal.addEventListener("click", onAction);
        detail.append(reveal);
      }
      open(target, heading);
    }

    function setContext({ visible = true, preference: nextPreference = "auto", defaultIncreased, lookupEntries: entries = [], restricted = false } = {}) {
      if (!visible) close({ restoreFocus: false });
      toolbar.hidden = !visible;
      lookupEntries = entries;
      restrictedLookup = restricted;
      preference = nextPreference;
      more.checked = preference === "more" || (preference === "auto" && defaultIncreased);
      preferenceStatus.textContent = preference === "auto" ? "Activity default" : "Saved preference";
      reset.hidden = preference === "auto";
      if (mode === "lookup" && panel.open) updateResults();
    }

    openButton.addEventListener("click", () => {
      if (panel.open && mode === "lookup") close();
      else showLookup(openButton);
    });
    dismiss.addEventListener("click", () => close());
    search.addEventListener("input", updateResults);
    searchForm.addEventListener("submit", event => {
      event.preventDefault();
      if (results.childElementCount === 1) results.querySelector("button").click();
      else results.querySelector("button")?.focus();
    });
    more.addEventListener("change", () => onPreferenceChange(more.checked ? "more" : "selective"));
    reset.addEventListener("click", () => {
      onPreferenceChange("auto");
      more.focus({ preventScroll: true });
    });
    panel.addEventListener("cancel", event => {
      event.preventDefault();
      close();
    });
    panel.addEventListener("click", event => {
      if (event.target === panel && event.clientY < panel.getBoundingClientRect().top) close();
    });
    panel.addEventListener("keydown", event => {
      if (["ArrowLeft", "ArrowRight", "Enter"].includes(event.key)) event.stopPropagation();
    });
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape" || event.defaultPrevented || !panel.open || panel.hasAttribute("data-modal")) return;
      if (!dock?.contains(event.target) && event.target.closest?.("dialog:not(.vocabulary-panel), [role=dialog]")) return;
      event.preventDefault();
      if (dock) event.stopPropagation();
      close();
    }, true);
    wide.addEventListener("change", () => {
      if (!panel.open) return;
      const target = origin;
      const focus = panel.contains(document.activeElement) ? document.activeElement : heading;
      close({ restoreFocus: false });
      open(target, focus);
    });

    return { panelId: id, setContext, showDefinition, showRestriction, close, isOpen: () => panel.open };
  }

  window.NarajosVocabularyPanel = { create };
})();
