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
    nav.innerHTML = '<p><strong aria-current="page">Learn</strong> · <a href="/human-biology/membrane-components-revise.html">Revise</a> · <a href="#challenge/f170/f170-graft-recognition?from=catchup/f170/1.1.4.surface">Challenge: graft recognition</a> · <a href="#challenge/f170/f170-vesicle-directions?from=catchup/f170/1.1.4.surface">Challenge: vesicle directions</a></p>';
    title.after(nav);
  }
  new MutationObserver(addRoutes).observe(main, {childList: true, subtree: true});
  window.addEventListener('hashchange', addRoutes);
  addRoutes();
})();
