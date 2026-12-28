/* ============================================================
   theme.js — bascule clair/sombre
   Le thème initial est appliqué par un script inline dans <head>
   (avant le rendu) pour éviter le flash. Ici, on gère le clic.
   ============================================================ */
const Theme = {
  init() {
    const btn = document.getElementById('btn-theme');
    if (!btn) return;
    const apply = () => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      btn.textContent = dark ? '☀️' : '🌙';
      btn.setAttribute('aria-label', dark ? 'Passer en mode clair' : 'Passer en mode sombre');
      btn.title = btn.getAttribute('aria-label');
    };
    apply();
    btn.addEventListener('click', () => {
      const el = document.documentElement;
      const next = el.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      el.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* stockage indisponible */ }
      apply();
    });
  }
};
