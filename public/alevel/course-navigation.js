// Keep a breadcrumb with the history entry that opened the topic or exam activity.
window.ALevelCourseNavigation = {
  remember(page, from) {
    const paper = /^paper-p[123]$/.test(from);
    const topic = /^topic-/.test(page) && (!from || from === 'home' || from === 'topics' || paper || /^ptopics-p[123]$/.test(from));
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
    const paper = /^(paper|ptopics)-p([123])$/.exec(from);
    if (!paper) return null;
    return ['Paper ' + paper[2] + (paper[1] === 'ptopics' ? ' topics' : ''), '#' + from];
  }
};
