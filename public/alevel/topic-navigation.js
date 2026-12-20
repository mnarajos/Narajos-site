/* In-page navigation: never changes the app hash or learner state. */
(function () {
 'use strict';
 let cleanup = () => {};
 window.ALevelTopicNavigation = {
  clear() { cleanup(); cleanup = () => {}; },
  mount(main) {
   this.clear();
   const sections = [...main.querySelectorAll('section.stage')];
   if (sections.length < 2) return;
   const nav = document.createElement('nav');
   nav.className = 'topic-jump';
   nav.setAttribute('aria-label', 'On this page');
   const menu = document.createElement('details');
   const summary = document.createElement('summary');
   summary.textContent = 'Jump to…';
   const title = document.createElement('strong');
   title.className = 'topic-jump-title';
   title.textContent = 'On this page';
   const list = document.createElement('ul');
   const entries = [];
   function add(target, label, nested) {
    if (!target) return;
    if (!target.id) target.id = 'topic-jump-' + entries.length;
    const li = document.createElement('li'), link = document.createElement('a');
    if (nested) li.className = 'topic-jump-subtopic';
    link.href = '#' + target.id;
    link.textContent = label;
    link.addEventListener('click', event => {
     event.preventDefault();
     for (let parent = target.parentElement; parent && parent !== main; parent = parent.parentElement) {
      if (parent.tagName === 'DETAILS') parent.open = true;
     }
     menu.open = wide.matches;
     target.tabIndex = -1;
     target.scrollIntoView({block: 'start'});
     target.focus({preventScroll: true});
     mark(target);
    });
    li.append(link); list.append(li); entries.push({target, link});
   }
   sections.forEach(section => {
    const heading = section.querySelector('h2');
    add(heading, heading.textContent, false);
    section.querySelectorAll('.chead h3').forEach(heading => add(heading, heading.textContent, true));
   });
   function mark(target) {
    entries.forEach(entry => {
     if (entry.target === target) entry.link.setAttribute('aria-current', 'location');
     else entry.link.removeAttribute('aria-current');
    });
   }
   menu.append(summary, title, list); nav.append(menu);
   main.querySelector('h1').after(nav);
   const wide = window.matchMedia('(min-width: 75rem)');
   function layout() { menu.open = wide.matches; }
   layout(); wide.addEventListener('change', layout);
   let frame;
   function update() {
    frame = null;
    const header = document.querySelector('header.top');
    const offset = header && getComputedStyle(header).position === 'sticky' ? header.getBoundingClientRect().height + 16 : 16;
    main.style.setProperty('--topic-jump-top', offset + 'px');
    const visible = entries.filter(entry => !entry.target.closest('details:not([open])'));
    let current = visible[0];
    visible.forEach(entry => { if (entry.target.getBoundingClientRect().top <= offset + 70) current = entry; });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = visible.at(-1);
    if (current) mark(current.target);
   }
   function schedule() { if (!frame) frame = requestAnimationFrame(update); }
   window.addEventListener('scroll', schedule, {passive:true});
   window.addEventListener('resize', schedule);
   main.addEventListener('toggle', schedule, true);
   update();
   cleanup = () => {
    cancelAnimationFrame(frame); nav.remove();
    wide.removeEventListener('change', layout);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    main.removeEventListener('toggle', schedule, true);
    main.style.removeProperty('--topic-jump-top');
   };
  }
 };
})();
