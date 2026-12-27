/* ============================================================
   flashcards.js — cartes mémoire (retournement + révision)
   ============================================================ */
const Flashcards = {
  state: null,

  /* Construit la liste de mots à revoir :
     - mots marqués « à revoir » (next <= now)
     - sinon une sélection aléatoire parmi le pool */
  buildDeck(pool) {
    const now = Date.now();
    const due = pool.filter(w => {
      const p = Progress.data.words[w.id];
      return p && p.next > 0 && p.next <= now;
    });
    if (due.length >= 3) return due;
    /* pas assez de mots dus → on complète au hasard */
    const rest = pool.filter(w => !due.includes(w));
    shuffle(rest);
    return due.concat(rest.slice(0, Math.max(0, 20 - due.length))).slice(0, 20);
  },

  render(container, pool, title) {
    this.state = { deck: this.buildDeck(pool), idx: 0 };
    if (!this.state.deck.length) {
      container.innerHTML = '<div class="card">Aucun mot à montrer pour le moment.</div>';
      return;
    }
    container.innerHTML = `
      <div class="card flash-deck">
        <h2>${title}</h2>
        <p>Retourne la carte en cliquant dessus, puis dis-toi honnêtement si tu connaissais le mot.</p>
        <div class="flash-card" id="flash-card">
          <div class="flash-inner">
            <div class="flash-face front">
              <span class="small-label">Suédois</span>
              <span class="big" id="flash-front"></span>
            </div>
            <div class="flash-face back">
              <span class="small-label">Français</span>
              <span class="big" id="flash-back"></span>
            </div>
          </div>
        </div>
        <div class="flash-nav">
          <button class="btn-secondary" id="flash-prev">← Précédent</button>
          <button class="btn-secondary" id="flip-btn">Retourner</button>
          <button class="btn-primary" id="flash-next">Suivant →</button>
        </div>
        <div class="flash-nav" style="margin-top:.5rem">
          <button class="btn-secondary" id="flash-no">🤔 À revoir</button>
          <button class="btn-primary" id="flash-yes">✅ Je savais</button>
        </div>
        <div class="flash-progress" id="flash-progress"></div>
      </div>`;

    const card = container.querySelector('#flash-card');
    const frontEl = container.querySelector('#flash-front');
    const backEl = container.querySelector('#flash-back');
    const progEl = container.querySelector('#flash-progress');

    const show = () => {
      const w = this.state.deck[this.state.idx];
      card.classList.remove('flipped');
      frontEl.textContent = w.sv;
      backEl.textContent = w.fr;
      progEl.textContent = `Carte ${this.state.idx + 1} / ${this.state.deck.length}`;
      /* bouton 🔊 sur le mot suédois */
      const oldBtn = frontEl.querySelector('button');
      if (oldBtn) oldBtn.remove();
      const row = document.createElement('span');
      row.appendChild(AudioPlay.speakButton(w.sv));
      frontEl.appendChild(row);
    };

    const grade = (known) => {
      const w = this.state.deck[this.state.idx];
      Progress.bumpWord(w.id, known);
      this.next();
    };

    this.next = () => {
      if (this.state.idx < this.state.deck.length - 1) this.state.idx++;
      else {
        container.innerHTML = `<div class="card" style="text-align:center">
          <h2>🎉 Fin de la session !</h2>
          <p>Continue comme ça, les mots s'installent petit à petit.</p>
          <p><button class="btn-primary" onclick="location.hash='#/flashcards'">Rejouer une session</button>
          <button class="btn-secondary" onclick="location.hash='#/'">Retour au cours</button></p>
        </div>`;
        return;
      }
      show();
    };

    card.addEventListener('click', () => card.classList.toggle('flipped'));
    container.querySelector('#flip-btn').addEventListener('click', () => card.classList.toggle('flipped'));
    container.querySelector('#flash-next').addEventListener('click', () => this.next());
    container.querySelector('#flash-prev').addEventListener('click', () => {
      if (this.state.idx > 0) { this.state.idx--; show(); }
    });
    container.querySelector('#flash-yes').addEventListener('click', () => grade(true));
    container.querySelector('#flash-no').addEventListener('click', () => grade(false));

    show();
  }
};
