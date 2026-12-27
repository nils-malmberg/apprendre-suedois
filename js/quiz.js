/* ============================================================
   quiz.js — moteur d'exercices interactifs
   Types : qcm, fill, match, dictee, listen, translate
   ============================================================ */
const Quiz = {
  /* Point d'entrée : rend une liste d'exercices dans `container`.
     Retourne une Promise résolue quand tous sont terminés. */
  async render(moduleId, exercises, container, startIndex = 0) {
    container.innerHTML = '';
    let ok = 0;
    for (let i = startIndex; i < exercises.length; i++) {
      const ex = exercises[i];
      const el = await Quiz.runExercise(moduleId, ex, container);
      if (el) ok++;
    }
    return ok;
  },

  /* ------- QCM / écoute (mêmes boutons de choix) ------- */
  async runChoices(moduleId, ex, container, playText, label) {
    return new Promise((resolve) => {
      const box = document.createElement('div');
      box.className = 'exercise';
      box.innerHTML = `<div class="prompt">${label ? `<span class="tag exercise">${label}</span>` : ''} ${ex.prompt}</div>`;
      if (ex.hint) { const h = document.createElement('div'); h.className = 'hint'; h.innerHTML = ex.hint; box.appendChild(h); }

      const actions = document.createElement('div');
      actions.style.display = 'flex';
      actions.style.gap = '.6rem';
      actions.style.flexWrap = 'wrap';
      actions.style.marginBottom = '.7rem';
      if (playText) actions.appendChild(AudioPlay.speakButton(playText));
      if (playText) actions.appendChild(AudioPlay.speakButton(playText, true));
      box.appendChild(actions);

      const grid = document.createElement('div');
      grid.className = 'choices';
      const fb = document.createElement('div');
      fb.className = 'feedback';

      const buttons = ex.options.map((opt, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'choice';
        b.textContent = opt;
        b.addEventListener('click', () => {
          if (b.disabled) return;
          const good = i === ex.answer;
          buttons.forEach((x, j) => {
            x.disabled = true;
            if (j === ex.answer) x.classList.add('right');
          });
          if (!good) b.classList.add('wrong');
          fb.className = 'feedback show ' + (good ? 'ok' : 'ko');
          fb.innerHTML = (good ? '✅ Bien joué !' : '❌ Pas tout à fait.')
            + (ex.explain ? `<span class="explain">${ex.explain}</span>` : '');
          Progress.markResult(moduleId, ex.id, good);
          resolve(good);
        });
        grid.appendChild(b);
        return b;
      });
      box.appendChild(grid);
      box.appendChild(fb);
      container.appendChild(box);
    });
  },

  /* ------- Remplir le trou ------- */
  runFill(moduleId, ex, container) {
    const box = document.createElement('div');
    box.className = 'exercise';
    const parts = ex.prompt.split('___');
    const promptEl = document.createElement('div');
    promptEl.className = 'prompt';
    promptEl.innerHTML = `<span class="tag exercise">Compléter</span> `;
    promptEl.appendChild(document.createTextNode(parts[0]));
    const input = document.createElement('input');
    input.className = 'fill-input';
    input.autocapitalize = 'none';
    input.spellcheck = false;
    promptEl.appendChild(input);
    if (parts[1]) promptEl.appendChild(document.createTextNode(parts[1]));
    box.appendChild(promptEl);
    if (ex.hint) { const h = document.createElement('div'); h.className = 'hint'; h.innerHTML = ex.hint; box.appendChild(h); }

    const fb = document.createElement('div');
    fb.className = 'feedback';

    const check = (val) => {
      const norm = s => s.trim().toLowerCase().replace(/[.!?…\s]+$/g, '');
      const answers = (ex.accept && ex.accept.length ? ex.accept : [ex.word])
        .map(a => (Array.isArray(a) ? a : [a]).map(norm));
      const good = answers.some(a => a[0] === norm(val));
      input.disabled = true;
      chips.forEach(c => c.disabled = true);
      input.classList.add(good ? 'right' : 'wrong');
      fb.className = 'feedback show ' + (good ? 'ok' : 'ko');
      const ans = (ex.accept && ex.accept.length ? ex.accept[0] : ex.word);
      const ansTxt = Array.isArray(ans) ? ans.join(' / ') : ans;
      fb.innerHTML = (good ? '✅ Bien joué !' : `❌ La réponse était : <b>${ansTxt}</b>`)
        + (ex.explain ? `<span class="explain">${ex.explain}</span>` : '');
      Progress.markResult(moduleId, ex.id, good);
      return good;
    };

    /* Banque de mots ? */
    let chips = [];
    if (ex.bank) {
      const bank = document.createElement('div');
      bank.className = 'wordbank';
      const shuffled = shuffle(ex.bank.slice());
      chips = shuffled.map(w => {
        const c = document.createElement('button');
        c.type = 'button';
        c.className = 'wordchip';
        c.textContent = w;
        c.addEventListener('click', () => {
          if (c.classList.contains('used')) return;
          c.classList.add('used');
          input.value = w;
          check(w);
        });
        bank.appendChild(c);
        return c;
      });
      box.appendChild(bank);
    }

    const btnRow = document.createElement('div');
    btnRow.style.marginTop = '.6rem';
    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'btn-primary';
    okBtn.textContent = 'Vérifier';
    okBtn.addEventListener('click', () => check(input.value));
    btnRow.appendChild(okBtn);
    if (ex.word) {
      const sp = AudioPlay.speakButton(ex.word, false, 'btn-speak');
      btnRow.appendChild(sp);
    }
    box.appendChild(btnRow);
    box.appendChild(fb);
    container.appendChild(box);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') check(input.value); });
    input.focus();
    return { box };
  },

  /* ------- Associer les paires ------- */
  runMatch(moduleId, ex, container) {
    const box = document.createElement('div');
    box.className = 'exercise';
    const promptEl = document.createElement('div');
    promptEl.className = 'prompt';
    promptEl.innerHTML = `<span class="tag exercise">Associer</span> ${ex.prompt}`;
    box.appendChild(promptEl);
    const hint = document.createElement('div');
    hint.className = 'hint';
    hint.textContent = 'Clique sur un mot suédois, puis sur sa traduction.';
    box.appendChild(hint);

    const grid = document.createElement('div');
    grid.className = 'match-grid';
    const colL = document.createElement('div');
    colL.className = 'match-col';
    colL.innerHTML = '<h4>Suédois</h4>';
    const colR = document.createElement('div');
    colR.className = 'match-col';
    colR.innerHTML = '<h4>Français</h4>';

    const pairs = shuffle(ex.pairs.slice());
    const leftBtns = pairs.map(p => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'match-item';
      b.textContent = p[0]; b.dataset.pair = p[0];
      b.addEventListener('click', () => pick(b, 'L'));
      colL.appendChild(b); return b;
    });
    const rightBtns = shuffle(pairs.slice()).map(p => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'match-item';
      b.textContent = p[1]; b.dataset.pair = p[0];
      b.addEventListener('click', () => pick(b, 'R'));
      colR.appendChild(b); return b;
    });

    let selL = null, selR = null, matched = 0, wrong = 0;
    function pick(b, side) {
      if (b.disabled) return;
      if (side === 'L') { leftBtns.forEach(x => x.classList.remove('selected')); selL = b; b.classList.add('selected'); }
      else { rightBtns.forEach(x => x.classList.remove('selected')); selR = b; b.classList.add('selected'); }
      if (selL && selR) {
        const good = selL.dataset.pair === selR.dataset.pair;
        if (good) {
          matched++;
          selL.classList.remove('selected'); selR.classList.remove('selected');
          selL.classList.add('right'); selR.classList.add('right');
          selL.disabled = selR.disabled = true;
          if (matched === pairs.length) finish();
        } else {
          wrong++;
          selL.classList.add('wrong'); selR.classList.add('wrong');
          const a = selL, c = selR;
          setTimeout(() => { a.classList.remove('wrong'); c.classList.remove('wrong'); }, 450);
          selL.classList.remove('selected'); selR.classList.remove('selected');
          selL = selR = null;
        }
      }
    }

    const fb = document.createElement('div');
    fb.className = 'feedback';
    function finish() {
      const good = wrong === 0;
      fb.className = 'feedback show ' + (good ? 'ok' : 'ko');
      fb.innerHTML = (good ? '✅ Parfait, toutes les paires trouvées du premier coup !'
                           : `✅ Terminé, avec ${wrong} erreur(s).`)
        + (ex.explain ? `<span class="explain">${ex.explain}</span>` : '');
      Progress.markResult(moduleId, ex.id, good);
    }

    grid.appendChild(colL); grid.appendChild(colR);
    box.appendChild(grid);
    box.appendChild(fb);
    container.appendChild(box);
    return { box };
  },

  /* ------- Dictée ------- */
  runDictee(moduleId, ex, container) {
    const box = document.createElement('div');
    box.className = 'exercise';
    const promptEl = document.createElement('div');
    promptEl.className = 'prompt';
    promptEl.innerHTML = `<span class="tag exercise">Dictée</span> ${ex.prompt || 'Écoute et écris le mot qui suit.'}`;
    box.appendChild(promptEl);

    const row = document.createElement('div');
    row.className = 'dictee-box';
    row.appendChild(AudioPlay.speakButton(ex.text));
    row.appendChild(AudioPlay.speakButton(ex.text, true));
    const input = document.createElement('input');
    input.className = 'fill-input';
    input.placeholder = 'Écris ici…';
    input.autocapitalize = 'none';
    input.spellcheck = false;
    row.appendChild(input);
    box.appendChild(row);

    const fb = document.createElement('div');
    fb.className = 'feedback';
    const btnRow = document.createElement('div');
    btnRow.style.marginTop = '.6rem';
    const okBtn = document.createElement('button');
    okBtn.type = 'button'; okBtn.className = 'btn-primary'; okBtn.textContent = 'Vérifier';
    const check = (val) => {
      const norm = s => s.trim().toLowerCase().replace(/[.!?…\s]+$/g, '');
      const answers = (ex.accept && ex.accept.length ? ex.accept : [ex.text]).map(a => norm(a));
      const good = answers.includes(norm(val));
      input.disabled = true; okBtn.disabled = true;
      input.classList.add(good ? 'right' : 'wrong');
      fb.className = 'feedback show ' + (good ? 'ok' : 'ko');
      fb.innerHTML = (good ? '✅ Orthographe parfaite !'
                           : `❌ Le mot s'écrivait : <b>${ex.text}</b>`)
        + (ex.explain ? `<span class="explain">${ex.explain}</span>` : '');
      Progress.markResult(moduleId, ex.id, good);
      return good;
    };
    okBtn.addEventListener('click', () => check(input.value));
    btnRow.appendChild(okBtn);
    box.appendChild(btnRow);
    box.appendChild(fb);
    container.appendChild(box);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') check(input.value); });
    return { box };
  },

  /* ------- Traduction FR → SV ------- */
  runTranslate(moduleId, ex, container) {
    const box = document.createElement('div');
    box.className = 'exercise';
    const promptEl = document.createElement('div');
    promptEl.className = 'prompt';
    promptEl.innerHTML = `<span class="tag exercise">Traduire</span> ${ex.prompt || 'Traduis cette phrase en suédois.'}`;
    box.appendChild(promptEl);
    const fr = document.createElement('div');
    fr.style.fontStyle = 'italic';
    fr.style.marginBottom = '.6rem';
    fr.textContent = '« ' + ex.fr + ' »';
    box.appendChild(fr);

    const input = document.createElement('input');
    input.className = 'fill-input';
    input.style.width = '100%';
    input.placeholder = 'Ta traduction…';
    input.autocapitalize = 'sentences';
    box.appendChild(input);

    const fb = document.createElement('div');
    fb.className = 'feedback';
    const btnRow = document.createElement('div');
    btnRow.style.marginTop = '.6rem';
    btnRow.style.gap = '.6rem';
    btnRow.style.display = 'flex';
    btnRow.style.flexWrap = 'wrap';
    const okBtn = document.createElement('button');
    okBtn.type = 'button'; okBtn.className = 'btn-primary'; okBtn.textContent = 'Vérifier';
    const check = (val) => {
      const norm = s => s.trim().toLowerCase().replace(/[.!?…\s]+/g, ' ').replace(/\s+/g, ' ').trim();
      const answers = (ex.accept && ex.accept.length ? ex.accept : [ex.answer]).map(norm);
      const good = answers.includes(norm(val));
      input.disabled = true; okBtn.disabled = true;
      input.classList.add(good ? 'right' : 'wrong');
      fb.className = 'feedback show ' + (good ? 'ok' : 'ko');
      fb.innerHTML = (good ? '✅ Excellent !'
                           : `❌ Une bonne traduction : <b>${ex.answer}</b>`)
        + (ex.explain ? `<span class="explain">${ex.explain}</span>` : '');
      Progress.markResult(moduleId, ex.id, good);
      return good;
    };
    okBtn.addEventListener('click', () => check(input.value));
    const sp = AudioPlay.speakButton(ex.answer, false, 'btn-speak');
    sp.title = 'Écouter la bonne réponse';
    btnRow.appendChild(okBtn);
    btnRow.appendChild(sp);
    box.appendChild(btnRow);
    box.appendChild(fb);
    container.appendChild(box);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') check(input.value); });
    return { box };
  },

  /* ------- Dispatch ------- */
  async runExercise(moduleId, ex, container) {
    if (ex.type === 'qcm') return Quiz.runChoices(moduleId, ex, container, ex.speakText, 'QCM');
    if (ex.type === 'listen') return Quiz.runChoices(moduleId, ex, container, ex.sentence, 'Écoute');
    if (ex.type === 'fill') { Quiz.runFill(moduleId, ex, container); return new Promise(r => setTimeout(r, 0)); }
    if (ex.type === 'match') { Quiz.runMatch(moduleId, ex, container); return new Promise(r => setTimeout(r, 0)); }
    if (ex.type === 'dictee') { Quiz.runDictee(moduleId, ex, container); return new Promise(r => setTimeout(r, 0)); }
    if (ex.type === 'translate') { Quiz.runTranslate(moduleId, ex, container); return new Promise(r => setTimeout(r, 0)); }
    container.innerHTML += '<div class="card">Type d\'exercice inconnu</div>';
    return new Promise(r => setTimeout(r, 0));
  }
};

/* Utilitaire : mélange Fisher-Yates */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
