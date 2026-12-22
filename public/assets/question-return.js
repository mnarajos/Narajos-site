/* Keeps a way back to the question in view while teaching opened from that question is being read.
   Each course already has its own return control, which restores the saved answer. This shows a
   button at the bottom of the screen whenever that control is scrolled out of view, and presses it. */
(function () {
  "use strict";
  const HUMAN_MARKER = "narajos-human-challenge-v2-session-reteach-return";
  const RETURN = /^[←\s]*return to (your |the )?(challenge )?question$/i;
  const human = document.body.classList.contains("course-human-biology");
  let controls = [], queued = false, stale = true;

  const holder = document.createElement("div");
  holder.className = "question-return";
  holder.hidden = true;
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "← Back to your question";
  holder.append(button);

  // Human Biology keeps its control for any unfinished set, so show the button only after Reteach.
  function openedFromQuestion() {
    try {
      const marker = JSON.parse(sessionStorage.getItem(HUMAN_MARKER) || "null");
      const here = location.hash.slice(1).split("?")[0];
      return !!marker && (marker.route === here || marker.route === here.replace(/\/\d+$/, ""));
    } catch (_) { return false; }
  }
  function find() {
    const main = document.querySelector("main");
    if (!main) return [];
    if (human) return openedFromQuestion() ? [...main.querySelectorAll("[data-hb-resume]")] : [];
    return [...main.querySelectorAll("a[href],button")].filter(item => RETURN.test(item.textContent.trim()));
  }
  function place() {
    queued = false;
    // Look for the course's control at most once per frame, however much of the page has changed.
    if (stale) { controls = find(); stale = false; }
    const shown = controls.filter(item => item.isConnected && item.getClientRects().length);
    const inView = shown.some(item => {
      const box = item.getBoundingClientRect();
      return box.top >= 0 && box.bottom <= window.innerHeight;
    });
    document.documentElement.classList.toggle("has-question-return", shown.length > 0);
    holder.hidden = !shown.length || inView;
  }
  function queue() {
    if (!queued) { queued = true; requestAnimationFrame(place); }
  }
  function refresh() { stale = true; queue(); }

  button.addEventListener("click", () => {
    const target = controls.find(item => item.isConnected && item.getClientRects().length);
    if (target) target.click();
  });
  document.body.append(holder);
  const main = document.querySelector("main");
  if (main) new MutationObserver(refresh).observe(main, {childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "open"]});
  window.addEventListener("hashchange", () => setTimeout(refresh));
  window.addEventListener("scroll", queue, {passive: true});
  window.addEventListener("resize", queue);
  refresh();
})();
