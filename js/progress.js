/* ============================================================
   progress.js — suivi de progression (localStorage)
   ============================================================ */
const Progress = {
  KEY: 'suedois-progress-v2', /* v2 : restructuration suivant la progression Rivstart A1+A2 */
  data: null,

  load() {
    try {
      this.data = JSON.parse(localStorage.getItem(this.KEY)) || null;
    } catch (e) { this.data = null; }
    if (!this.data) this.data = { modules: {}, words: {}, quiz: {} };
    return this.data;
  },

  save() {
    localStorage.setItem(this.KEY, JSON.stringify(this.data));
    this.updateMini();
  },

  /* --- Exercices --- */
  markDone(moduleId, exId) {
    this.data.modules[moduleId] = this.data.modules[moduleId] || { done: {}, score: 0, total: 0 };
    const m = this.data.modules[moduleId];
    if (!m.done[exId]) {
      m.done[exId] = true;
      m.total = Object.keys(m.done).length;
    }
    this.save();
  },

  markResult(moduleId, exId, ok) {
    const m = this.data.modules[moduleId] = this.data.modules[moduleId] || { done: {}, score: 0, total: 0 };
    if (!m.done[exId]) { m.total = Object.keys(m.done).length + 1; }
    m.done[exId] = true;
    if (ok) m.score = (m.score || 0) + 1;
    this.save();
  },

  /* --- Mots de vocabulaire (flashcards) --- */
  bumpWord(wordId, known) {
    this.data.words[wordId] = this.data.words[wordId] || { seen: 0, known: 0, next: 0 };
    const w = this.data.words[wordId];
    w.seen++;
    const now = Date.now();
    if (known) { w.known++; w.next = now + 86400000; }        // revoir dans 1 jour
    else { w.next = Math.min(w.next || 0, now + 3600000); }     // revoir dans 1 h
    this.save();
  },

  /* --- Quiz de module --- */
  setQuiz(moduleId, score, total) {
    this.data.quiz[moduleId] = { score, total, ts: Date.now() };
    this.save();
  },

  /* --- Statistiques --- */
  moduleStats(moduleId) {
    const m = this.data.modules[moduleId] || { done: {}, score: 0, total: 0 };
    return {
      done: Object.keys(m.done).length,
      score: m.score || 0,
      total: m.total || 0
    };
  },

  isModuleComplete(moduleId, totalExercises) {
    return this.moduleStats(moduleId).done >= totalExercises;
  },

  overallProgress() {
    const mods = Object.keys(MODULES);
    if (!mods.length) return 0;
    let done = 0, total = 0;
    mods.forEach(id => {
      const m = this.data.modules[id] || { done: {} };
      const n = MODULES[id].exercises.length;
      done += Object.keys(m.done).length;
      total += n;
    });
    return total ? Math.round(100 * done / total) : 0;
  },

  quizAvg() {
    const q = Object.values(this.data.quiz);
    if (!q.length) return null;
    const s = q.reduce((a, x) => a + (x.score / x.total), 0);
    return Math.round(100 * s / q.length);
  },

  wordsLearned() {
    return Object.values(this.data.words).filter(w => w.known >= 3).length;
  },

  updateMini() {
    const el = document.getElementById('progress-mini');
    if (el) el.textContent = this.overallProgress() + ' %';
  }
};
