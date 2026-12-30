/* ============================================================
   audio.js — prononciation : MP3 (si présent) → TTS (sv-SE)

   ⚠️ iOS/Safari : la première lecture (play() ET speak() TTS)
   doit être lancée SYNCHRONEMENT dans le geste utilisateur.
   On ne fait donc aucun fetch/await avant play() : le manifeste
   audio/manifest.js (window.AUDIO_MANIFEST, liste des MP3
   disponibles) est chargé par <script> au démarrage — le site
   fonctionne ainsi 100 % en local (file://), sans serveur.
   ============================================================ */
const AudioPlay = {
  ttsVoice: null,
  manifest: null,   // Set des slugs ayant un MP3 (null = pas encore chargé)
  _el: null,        // élément <audio> partagé (iOS se limite en nombre)
  _ttsToken: 0,     // pour ignorer les événements TTS en retard

  init() {
    if (!this._el) {
      this._el = new Audio();
      this._el.preload = 'auto';
    }
    /* Manifeste des MP3 disponibles.
       En local (file://) : window.AUDIO_MANIFEST est défini par
       <script src="audio/manifest.js"> (aucun fetch possible).
       En ligne : on tente aussi manifest.json (fraîcheur). */
    if (Array.isArray(window.AUDIO_MANIFEST)) {
      this.manifest = new Set(window.AUDIO_MANIFEST);
    }
    if (window.fetch && location.protocol.startsWith('http')) {
      fetch('audio/manifest.json', { cache: 'no-cache' })
        .then(r => (r.ok ? r.json() : null))
        .then(list => { if (Array.isArray(list)) this.manifest = new Set(list); })
        .catch(() => {});
    }
    if ('speechSynthesis' in window) {
      const pick = () => {
        const voices = speechSynthesis.getVoices();
        this.ttsVoice =
          voices.find(v => v.lang === 'sv-SE') ||
          voices.find(v => v.lang.startsWith('sv')) || null;
      };
      pick();
      speechSynthesis.onvoiceschanged = pick;
    }
  },

  /* Homophones qui se collisionnent avec la règle « ä/å → a, ö → o »
     (identique à tools/generate_audio.py) :
       ar.mp3 = « är » / ar-2.mp3 = « år »
       har.mp3 = « har » / har-2.mp3 = « här »
     Clés en forme NFD minuscule (U+0308 tréma, U+030A rond). */
  _slugOverrides: {
    'a\u030ar': 'ar-2',
    'ha\u0308r': 'har-2'
  },

  slugOf(text) {
    const nfd = String(text).normalize('NFD').toLowerCase();
    if (this._slugOverrides[nfd] !== undefined) return this._slugOverrides[nfd];
    return nfd
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ä/g, 'a').replace(/å/g, 'a').replace(/ö/g, 'o')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  },

  /* true = MP3 connu, false = MP3 absent, null = manifeste pas encore chargé */
  hasMp3(text) {
    const slug = this.slugOf(text);
    if (!slug) return false;
    return this.manifest ? this.manifest.has(slug) : null;
  },

  /* Lecture MP3 SYNCHRONIQUE — à appeler directement dans le click. */
  playMp3(text, rate = 1, onFail = null) {
    const slug = this.slugOf(text);
    if (!slug) return false;
    const a = this._el;
    a.pause();
    a.onerror = null;
    a.src = 'audio/mots/' + slug + '.mp3';
    a.playbackRate = rate;
    if (onFail) a.onerror = onFail;
    const p = a.play();
    if (p && p.catch) p.catch(() => {});
    return true;
  },

  /* TTS — à appeler dans le geste utilisateur.
     iOS/Webkit : un speak() juste après cancel() est parfois
     avale ; si onstart ne vient pas, on réessaie une fois. */
  speakTTS(text, rate = 0.92) {
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window) || !text) { resolve('none'); return; }
      const token = ++this._ttsToken;
      let started = false;
      try { speechSynthesis.cancel(); } catch (e) { /* ignore */ }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'sv-SE';
      if (this.ttsVoice) u.voice = this.ttsVoice;
      u.rate = rate;
      u.onstart = () => { started = true; };
      u.onend = () => { if (token === this._ttsToken) resolve('tts'); };
      u.onerror = () => { if (token === this._ttsToken) resolve('tts'); };
      try { speechSynthesis.speak(u); } catch (e) { resolve('none'); return; }
      setTimeout(() => {
        if (token !== this._ttsToken || started) return;
        try { speechSynthesis.speak(u); } catch (e) { resolve('none'); }
      }, 350);
      setTimeout(() => { if (token === this._ttsToken) resolve('tts'); }, 12000);
    });
  },

  /* Joue du texte suédois : MP3 (si présent) sinon TTS.
     rate : vitesse MP3 (1 = normale, 0.65 = lent). */
  speak(text, rate = 1) {
    if (!text) return Promise.resolve('none');
    const ttsRate = rate === 1 ? 0.92 : rate;
    const known = this.hasMp3(text);
    if (known !== false) {
      /* manifeste chargé et MP3 absent → direct TTS ; sinon on tente le MP3
         (s'il manque vraiment, onerror bascule sur le TTS). */
      if (this.playMp3(text, rate, () => this.speakTTS(text, ttsRate))) return 'mp3';
    }
    return this.speakTTS(text, ttsRate);
  },

  /* Coupe tout (naviguer entre pages) */
  stop() {
    this._ttsToken++;
    if (this._el) this._el.pause();
    if ('speechSynthesis' in window) {
      try { speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    }
  },

  /* Ajoute un bouton 🔊 qui lit le texte donné (synchronement, iOS-friendly) */
  speakButton(text, slow = false, cls = 'btn-speak') {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = cls + (slow ? ' slow' : '');
    btn.textContent = slow ? '🔊 lent' : '🔊';
    btn.title = slow ? 'Écouter lentement' : 'Écouter la prononciation';
    btn.addEventListener('click', () => {
      /* Synchronique : indispensable pour le 1er playback sur iOS. */
      this.speak(text, slow ? 0.65 : 1);
    });
    return btn;
  }
};
