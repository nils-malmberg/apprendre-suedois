/* ============================================================
   app.js — SPA : routeur, navigation, rendu des leçons
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Registre des modules (fichiers data/*.js) ---------- */
  const MODULES = {};
  window.MODULES = MODULES;
  for (let i = 0; i < 21; i++) {
    const key = 'Module' + String(i).padStart(2, '0');
    const M = window[key];
    if (M) MODULES[M.id] = M;
  }
  const MODULE_IDS = Object.keys(MODULES);

  /* ---------- Init ---------- */
  Progress.load();
  AudioPlay.init();
  Theme.init();

  const main = document.getElementById('main');
  const navList = document.getElementById('nav-list');
  const subtitle = document.getElementById('topbar-subtitle');
  const sidebar = document.getElementById('sidebar');

  /* ---------- Navigation latérale ---------- */
  function buildNav() {
    navList.innerHTML = '';
    MODULE_IDS.forEach(id => {
      const m = MODULES[id];
      const a = document.createElement('a');
      a.className = 'nav-link';
      a.dataset.route = 'module/' + id;
      a.href = '#/module/' + id;
      const done = Progress.moduleStats(id).done;
      const complete = done >= m.exercises.length;
      a.innerHTML = `<span class="num">${id}</span><span class="title">${m.title}</span>` +
        (complete ? '<span class="check">✓</span>' : '');
      if (complete) a.classList.add('done');
      a.addEventListener('click', () => {
        if (window.innerWidth <= 860) sidebar.classList.remove('open');
      });
      navList.appendChild(a);
    });
  }

  /* ---------- Routeur ---------- */
  function route() {
    AudioPlay.stop(); /* ne pas laisser une lecture en cours après navigation */
    const hash = location.hash || '#/';
    const parts = hash.replace(/^#\//, '').split('/');
    buildNav();
    Progress.updateMini();
    sidebar.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    if (parts[0] === '' || parts[0] === 'home') return renderHome();
    if (parts[0] === 'module' && parts[1] && MODULES[parts[1]]) {
      const m = MODULES[parts[1]];
      subtitle.textContent = 'Module ' + parts[1] + ' — ' + m.title;
      activateNav('module/' + parts[1]);
      return renderModule(m);
    }
    if (parts[0] === 'flashcards') {
      subtitle.textContent = 'Cartes mémoire';
      activateNav('flashcards');
      return renderFlashcards();
    }
    if (parts[0] === 'review') {
      subtitle.textContent = 'Révision globale';
      activateNav('review');
      return renderReview();
    }
    if (parts[0] === 'dashboard') {
      subtitle.textContent = 'Tableau de bord';
      activateNav('dashboard');
      return renderDashboard();
    }
    renderHome();
  }

  function activateNav(routeKey) {
    const link = sidebar.querySelector(`.nav-link[data-route="${routeKey}"]`);
    if (link) link.classList.add('active');
  }

  /* ---------- Page d'accueil ---------- */
  function renderHome() {
    subtitle.textContent = 'Cours de suédois interactif — niveau débutant';
    const started = Object.keys(Progress.data.modules).length > 0;
    const nextId = MODULE_IDS.find(id =>
      !Progress.isModuleComplete(id, MODULES[id].exercises.length)) || MODULE_IDS[0];

    main.innerHTML = `
      <div class="module-head">
        <div class="kicker">Cours complet · A0 → A1/A2</div>
        <h1>Bienvenue ! Vi lär dig svenska 🇸🇪</h1>
        <p>${MODULE_IDS.length} modules, des centaines d'exercices interactifs : vocabulaire,
           grammaire, orthographe, dictées et écoute — tout en français, pour débutant.</p>
      </div>
      <div class="card">
        <h2>Comment ça marche ?</h2>
        <ol>
          <li>Avance module par module (tu peux sauter, mais c'est progressif).</li>
          <li>Chaque module : <b>vocabulaire</b> avec bouton 🔊, <b>grammaire</b> expliquée en français,
             puis <b>exercices</b> (QCM, compléter, associer, dictée, écoute, traduction).</li>
          <li>Utilise les <b>cartes mémoire</b> régulièrement pour installer le vocabulaire.</li>
          <li>Suis ta progression dans le <b>tableau de bord</b>.</li>
        </ol>
        <p style="margin-top:.8rem">
          <button class="btn-primary" id="btn-start">${started ? 'Reprendre le cours' : 'Commencer le cours'} →</button>
          <button class="btn-secondary" id="btn-dash">📊 Tableau de bord</button>
        </p>
      </div>
      <div class="card">
        <h2>Le saviez-vous ?</h2>
        <p>Le suédois est la langue officielle de la Suède (≈ 10 millions de locuteurs) et l'une des
           langues scandinaves, cousine du danois et du norvégien. Les francophones ont un avantage :
           beaucoup de mots savants suédois ressemblent au français
           (<i>information, situation, decision</i>…).</p>
      </div>
      <div class="card">
        <h2>Sur quelles bases ?</h2>
        <p>Contenu <b>original</b> (explications et exercices écrits pour ce site), construit selon la
           progression pédagogique de la méthode <i>Rivstart A1+A2</i>
           (Paula Levy Scherrer &amp; Karl Lindemalm, Natur &amp; Kultur) : chapitres, points de
           grammaire et vocabulaire de référence de la méthode.</p>
        <p>Le site fonctionne <b>entièrement hors ligne</> : il suffit d'ouvrir
           <code>index.html</code> dans un navigateur, sans serveur ni connexion.</p>
      </div>`;
    main.querySelector('#btn-start').addEventListener('click', () => { location.hash = '#/module/' + nextId; });
    main.querySelector('#btn-dash').addEventListener('click', () => { location.hash = '#/dashboard'; });
  }

  /* ---------- Page module ---------- */
  function renderModule(m) {
    const vocab = m.vocab || [];
    const exCount = m.exercises.length;
    const stats = Progress.moduleStats(m.id);
    const complete = stats.done >= exCount;

    main.innerHTML = `
      <div class="module-head">
        <div class="kicker">Module ${m.id}</div>
        <h1>${m.title}</h1>
        <p>${m.intro}</p>
      </div>
      ${vocab.length ? `
      <div class="card">
        <h2><span class="tag vocab">Vocabulaire</span> Les mots du module</h2>
        <table class="vocab-table">
          <thead><tr><th>Suédois</th><th>🔊</th><th>Français</th></tr></thead>
          <tbody id="vocab-body"></tbody>
        </table>
        <p style="margin-top:.8rem;font-size:.85rem;color:var(--ink-soft)">
          Astuce : clique sur 🔊 pour écouter, puis utilise les cartes mémoire pour mémoriser.</p>
      </div>` : ''}
      ${m.grammar.map(g => `
      <div class="card">
        <h2><span class="tag grammar">Grammaire</span> ${g.title}</h2>
        ${g.html}
      </div>`).join('')}
      <div class="card">
        <h2><span class="tag exercise">Exercices</span> À toi de jouer (${exCount} exercices)</h2>
        ${complete ? '<p style="color:var(--ok);font-weight:600">✅ Module terminé — tu peux le refaire via la révision globale.</p>' : ''}
        <div id="exercises"></div>
      </div>`;

    /* Tableau du vocabulaire */
    const tbody = main.querySelector('#vocab-body');
    vocab.forEach(w => {
      const tr = document.createElement('tr');
      const tdSv = document.createElement('td');
      tdSv.className = 'vocab-sv';
      tdSv.textContent = w.sv;
      const tdAu = document.createElement('td');
      tdAu.appendChild(AudioPlay.speakButton(w.sv, false, 'btn-speak small'));
      const tdFr = document.createElement('td');
      tdFr.className = 'vocab-fr';
      tdFr.textContent = w.fr;
      tr.append(tdSv, tdAu, tdFr);
      tbody.appendChild(tr);
    });

    /* Exercices — un par un, pour garder le fil */
    const box = main.querySelector('#exercises');
    box.innerHTML = '<p class="hint" id="ex-progress"></p>';
    const progEl = main.querySelector('#ex-progress');
    let idx = 0;

    const next = () => {
      if (idx >= m.exercises.length) return showEnd(m, box);
      progEl.textContent = `Exercice ${idx + 1} / ${exCount}`;
      const ex = m.exercises[idx];
      Quiz.runExercise(m.id, ex, box).then(() => {
        idx++;
        setTimeout(next, 150);
      });
    };
    next();

    function showEnd(m, box) {
      const s = Progress.moduleStats(m.id);
      const pct = s.total ? Math.round(100 * s.score / s.total) : 0;
      const pass = pct >= 60;
      const sum = document.createElement('div');
      sum.className = 'quiz-summary ' + (pass ? 'pass' : 'fail');
      sum.innerHTML = `
        <span class="score">${pct} %</span>
        <div>
          <b>${pass ? 'Module validé ! Bra jobbat! 🎉' : 'Bon travail — refais-le pour consolider.'}</b>
          <div>${s.score} / ${s.total} bonnes réponses ce module (cumul).</div>
        </div>
        <div style="margin-left:auto;display:flex;gap:.5rem;flex-wrap:wrap">
          <button class="btn-secondary" id="end-retry">↻ Recommencer</button>
          <button class="btn-primary" id="end-next">Module suivant →</button>
        </div>`;
      box.appendChild(sum);
      main.querySelectorAll('.nav-link').forEach(l => l.classList.remove('done', 'check'));
      buildNav();
      if (pass) {
        const link = sidebar.querySelector(`.nav-link[data-route="module/${m.id}"]`);
        if (link) { link.classList.add('done'); link.insertAdjacentHTML('beforeend', '<span class="check">✓</span>'); }
      }
      const i = MODULE_IDS.indexOf(m.id);
      const nextId = MODULE_IDS[i + 1];
      sum.querySelector('#end-retry').addEventListener('click', () => {
        box.innerHTML = '<p class="hint" id="ex-progress"></p>';
        progEl = main.querySelector('#ex-progress');
        idx = 0; next();
      });
      sum.querySelector('#end-next').addEventListener('click', () => {
        location.hash = nextId ? '#/module/' + nextId : '#/dashboard';
      });
    }
  }

  /* ---------- Cartes mémoire ---------- */
  function renderFlashcards() {
    const pool = [];
    MODULE_IDS.forEach(id => (MODULES[id].vocab || []).forEach(w => pool.push({ id: id + '-' + w.sv, sv: w.sv, fr: w.fr })));
    main.innerHTML = '<div id="flash-box"></div>';
    Flashcards.render(main.querySelector('#flash-box'), pool, 'Cartes mémoire');
  }

  /* ---------- Révision globale ---------- */
  function renderReview() {
    const pool = [];
    MODULE_IDS.forEach(id => {
      const stats = Progress.moduleStats(id);
      const eligible = stats.done >= MODULES[id].exercises.length; // modules terminés
      MODULES[id].exercises.forEach(ex => {
        if (eligible || ex.type === 'qcm' || ex.type === 'fill') pool.push({ moduleId: id, ex });
      });
    });
    const pick = shuffle(pool.slice()).slice(0, 15);
    main.innerHTML = `
      <div class="module-head">
        <div class="kicker">Révision</div>
        <h1>Quiz de révision globale</h1>
        <p>15 questions tirées de tous tes modules. Les modules non terminés ne contribuent
           que par leurs QCM et complétions.</p>
      </div>
      <div class="card"><div id="review-box"></div></div>`;
    const box = main.querySelector('#review-box');
    let ok = 0, i = 0;
    /* comptage de session via hook sur Progress.markResult */
    const origMark = Progress.markResult.bind(Progress);
    Progress.markResult = (mid, exId, good) => { ok += good ? 1 : 0; origMark(mid, exId, good); };

    const step = () => {
      if (i >= pick.length) {
        const pct = Math.round(100 * ok / pick.length);
        box.insertAdjacentHTML('beforeend', `
          <div class="quiz-summary ${pct >= 60 ? 'pass' : 'fail'}">
            <span class="score">${pct} %</span>
            <div><b>${ok} / ${pick.length} bonnes réponses.</b>
            <div>${pct >= 60 ? 'Excellente révision !' : 'Repasse par les modules où ça coince.'}</div></div>
          </div>`);
        Progress.markResult = origMark;
        return;
      }
      const { moduleId, ex } = pick[i];
      const wrap = document.createElement('div');
      box.appendChild(wrap);
      Quiz.runExercise(moduleId, ex, wrap).then(() => {
        i++;
        setTimeout(step, 150);
      });
    };
    step();
  }

  /* ---------- Tableau de bord ---------- */
  function renderDashboard() {
    const overall = Progress.overallProgress();
    const quizAvg = Progress.quizAvg();
    const words = Progress.wordsLearned();
    const doneMods = MODULE_IDS.filter(id =>
      Progress.isModuleComplete(id, MODULES[id].exercises.length)).length;

    main.innerHTML = `
      <div class="module-head">
        <div class="kicker">Ta progression</div>
        <h1>Tableau de bord</h1>
      </div>
      <div class="dash-grid">
        <div class="stat"><div class="value">${overall} %</div><div class="label">Cours terminé</div>
          <div class="bar"><span style="width:${overall}%"></span></div></div>
        <div class="stat"><div class="value">${doneMods} / ${MODULE_IDS.length}</div><div class="label">Modules validés</div></div>
        <div class="stat"><div class="value">${quizAvg === null ? '—' : quizAvg + ' %'}</div><div class="label">Moyenne des quiz</div></div>
        <div class="stat"><div class="value">${words}</div><div class="label">Mots bien appris</div></div>
      </div>
      <div class="card">
        <h2>Détail par module</h2>
        <div id="dash-list"></div>
      </div>`;

    const list = main.querySelector('#dash-list');
    MODULE_IDS.forEach(id => {
      const m = MODULES[id];
      const s = Progress.moduleStats(id);
      const pct = m.exercises.length ? Math.round(100 * s.done / m.exercises.length) : 0;
      const row = document.createElement('div');
      row.className = 'module-progress-row';
      row.innerHTML = `
        <span class="mtitle"><a href="#/module/${id}" style="color:inherit;text-decoration:none">${id}. ${m.title}</a></span>
        <div class="bar"><span style="width:${pct}%"></span></div>
        <span class="pct">${pct} %</span>`;
      list.appendChild(row);
    });
  }

  /* ---------- Menu mobile ---------- */
  document.getElementById('btn-menu').addEventListener('click', () => sidebar.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (window.innerWidth <= 860 && sidebar.classList.contains('open') &&
        !sidebar.contains(e.target) && !e.target.closest('#btn-menu')) {
      sidebar.classList.remove('open');
    }
  });

  window.addEventListener('hashchange', route);
  route();
})();
