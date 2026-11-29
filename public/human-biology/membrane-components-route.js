/* Route links for the membrane-components lesson only. */
(function () {
  const main = document.getElementById('main');
  function addRoutes() {
    if (!/^#catchup\/f170\/1\.1\.4\.surface(?:\?|$)/.test(location.hash)) return;
    const title = main.querySelector('.k-catchup-concept h1');
    if (!title || main.querySelector('[data-membrane-routes]')) return;
    const nav = document.createElement('nav');
    nav.dataset.membraneRoutes = '';
    nav.setAttribute('aria-label', 'Learning routes');
    nav.className = 'membrane-routes';
    nav.innerHTML = '<div class="membrane-route-group"><span aria-current="page">Learn</span><a href="/human-biology/membrane-components-revise.html">Revise</a><details><summary>Challenge</summary><div class="membrane-challenge-links"><a href="#challenge/f170/f170-graft-recognition?from=catchup/f170/1.1.4.surface">Graft recognition</a><a href="#challenge/f170/f170-vesicle-directions?from=catchup/f170/1.1.4.surface">Vesicle directions</a></div></details></div>';
    title.after(nav);
  }
  new MutationObserver(addRoutes).observe(main, {childList: true, subtree: true});
  window.addEventListener('hashchange', addRoutes);
  addRoutes();
})();
