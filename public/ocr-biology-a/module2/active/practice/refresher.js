(() => {
  const diagram = document.querySelector('.carrier-anim');
  const button = document.getElementById('refresher-control');
  const note = document.getElementById('refresher-motion-note');
  if (!diagram || !button || !note) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = false;
  let finished = false;
  function reset() {
    diagram.classList.remove('is-playing');
    diagram.classList.add('is-reset');
    void diagram.getBoundingClientRect();
    diagram.classList.remove('is-reset');
    playing = false;
    finished = false;
  }
  function applyPreference() {
    if (reduced.matches) {
      reset();
      button.hidden = true;
      note.hidden = false;
    } else {
      button.hidden = false;
      note.hidden = true;
      button.textContent = 'Play animation';
    }
  }
  button.addEventListener('click', () => {
    if (finished) reset();
    playing = !playing;
    diagram.classList.toggle('is-playing', playing);
    button.removeAttribute('aria-label');
    button.textContent = playing ? 'Pause animation' : 'Resume animation';
  });
  diagram.addEventListener('animationend', event => {
    if (event.animationName !== 'refresher-travel' || finished) return;
    playing = false;
    finished = true;
    diagram.classList.remove('is-playing');
    button.innerHTML = '<svg class="replay-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle"><path d="M4 4v6h6"/><path d="M5.5 15a7.5 7.5 0 1 0 1.5-8L4 10"/></svg>'; button.setAttribute('aria-label', 'Replay animation'); button.style.minWidth = button.style.minHeight = '44px';
  });
  reduced.addEventListener('change', applyPreference);
  applyPreference();
})();
