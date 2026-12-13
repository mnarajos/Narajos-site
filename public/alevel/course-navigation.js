// Keep a breadcrumb with the history entry that opened the topic or exam activity.
const topicParents = new Map();
window.ALevelCourseNavigation = {
  remember(page, from) {
    const scope = /^topic-([a-z0-9]+)(?:\?paper=(p[123]))?$/.exec(page);
    if (scope) {
      if (scope[2]) from = 'paper-' + scope[2];
      else if (/^(lesson|catchup|challenge|theory|practice|immunity|plant|nutrient|energy|polymer)/.test(from || '')) from = topicParents.get(scope[1]) || from;
      if (/^(paper|ptopics)-p[123]$/.test(from || '')) topicParents.set(scope[1], from);
      else if (!from || ['home','topics'].includes(from)) topicParents.delete(scope[1]);
    }
    const paper = /^paper-p[123]$/.test(from);
    const topic = Boolean(scope);
    const exam = page === 'exam' && paper;
    const essay = page === 'exam-essaywriting' && ['exam', 'paper-p3', 'topic-p3w'].includes(from);
    const card = /^cards-p[123]$/.test(page) && (paper || from === 'flashcards');
    if ((topic || exam || essay || card) && history.state?.coursePage !== page) {
      history.replaceState({...history.state, coursePage:page, courseParent:from}, '');
    }
  },

  parent() {
    const state = history.state;
    if (state?.coursePage !== location.hash.slice(1)) return null;
    const from = state.courseParent;
    if (from === 'flashcards') return ['Flashcards', '#flashcards'];
    if (!from || from === 'home') return ['Topics', '#topics'];
    if (from === 'topics') return ['Topics', '#topics'];
    if (from === 'exam') return ['Exam Skills', '#exam'];
    if (from === 'topic-p3w') return ['Paper 3 essay', '#topic-p3w'];
    const scope = /^topic-([a-z0-9]+)(?:\?paper=(p[123]))?$/.exec(page);
    if (scope) {
      if (scope[2]) from = 'paper-' + scope[2];
      else if (/^(lesson|catchup|challenge|theory|practice|immunity|plant|nutrient|energy|polymer)/.test(from || '')) from = topicParents.get(scope[1]) || from;
      if (/^(paper|ptopics)-p[123]$/.test(from || '')) topicParents.set(scope[1], from);
      else if (!from || ['home','topics'].includes(from)) topicParents.delete(scope[1]);
    }
    const paper = /^(paper|ptopics)-p([123])$/.exec(from);
    if (!paper) return null;
    return ['Paper ' + paper[2] + (paper[1] === 'ptopics' ? ' topics' : ''), '#' + from];
  }
};
// Keep the paper scope in authored return links as well as browser history.
document.addEventListener('click', event => {
 const link=event.target.closest('a[href^="#topic-"]');
 if(!link || /^(#(?:topics|paper-|ptopics-|topic-)|#$)/.test(location.hash))return;
 const match=/^#topic-(a[1-8])$/.exec(link.getAttribute('href'));
 const parent=match&&topicParents.get(match[1]);
 const paper=parent&&/p[123]$/.exec(parent);
 if(paper)link.setAttribute('href','#topic-'+match[1]+'?paper='+paper[0]);
},true);
