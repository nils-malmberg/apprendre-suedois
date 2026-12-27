/* ============================================================
   audio.js — prononciation : MP3 (si présent) → TTS (sv-SE)
   ============================================================ */
const AudioPlay = {
  ttsVoice: null,

  init() {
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

  /* Cherche un MP3 correspondant au texte (mots uniquement) */
  mp3Url(text) {
    const slug = text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/ä/g, 'a').replace(/å/g, 'a').replace(/ö/g, 'o')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    if (!slug) return null;
    const url = 'audio/mots/' + slug + '.mp3';
    return new Promise((resolve) => {
      const probe = new Audio(url);
      probe.preload = 'metadata';
      probe.oncanplaythrough = () => resolve(url);
      probe.onerror = () => resolve(null);
      // garde-fou si le navigateur ne répond pas
      setTimeout(() => resolve(null), 1500);
    });
  },

  /* Joue du texte suédois. Retourne une Promise résolue à la fin. */
  async speak(text) {
    if (!text) return;
    const url = await this.mp3Url(text);
    if (url) {
      const a = new Audio(url);
      await new Promise((res) => { a.onended = res; a.onerror = res; a.play().catch(res); });
      return 'mp3';
    }
    return this.speakTTS(text);
  },

  /* Force la lecture TTS (bouton « texte ») */
  speakTTS(text, rate = 0.92) {
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window) || !text) { resolve('none'); return; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'sv-SE';
      if (this.ttsVoice) u.voice = this.ttsVoice;
      u.rate = rate;
      u.onend = () => resolve('tts');
      u.onerror = () => resolve('tts');
      speechSynthesis.speak(u);
    });
  },

  /* Ajoute un bouton 🔊 qui lit le texte donné */
  speakButton(text, slow = false, cls = 'btn-speak') {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = cls + (slow ? ' slow' : '');
    btn.textContent = slow ? '🔊 lent' : '🔊';
    btn.title = 'Écouter la prononciation';
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      if (slow) await this.speakTTS(text, 0.65);
      else await this.speak(text);
      btn.disabled = false;
    });
    return btn;
  }
};
