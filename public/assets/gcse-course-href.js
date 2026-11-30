// An explicit tier belongs to this visit. A later Settings choice supersedes
// older history entries, while a newly opened teacher link still wins.
(function () {
  const key = "narajos-gcse-tier-change";
  function revision() {
    try { return sessionStorage.getItem(key) || ""; } catch { return ""; }
  }
  function reconcile() {
    const url = new URL(location.href);
    const current = revision();
    if (!url.searchParams.has("tier")) return false;
    const stale = history.state?.tierRevision !== undefined && history.state.tierRevision !== current;
    if (stale) url.searchParams.delete("tier");
    history.replaceState({...history.state, tierRevision: current}, "", url);
    return stale;
  }
  reconcile();
  window.addEventListener("pageshow", event => {
    if (event.persisted && reconcile()) location.reload();
  });
  window.addEventListener("hashchange", () => {
    if (reconcile()) location.reload();
  });
  window.GcseTierJourney = {
    changed() {
      try { sessionStorage.setItem(key, String(Date.now())); } catch {}
    },
    courseHref(hash = "") {
      const tier = new URLSearchParams(location.search).get("tier");
      const search = ["foundation", "higher"].includes(tier) ? "?tier=" + tier : "";
      return "/gcse/" + search + hash;
    }
  };
})();
