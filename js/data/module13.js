/* ============================================================
   Module 13 — À toi de jouer (grande revue finale)
   ============================================================ */
window.Module13 = {
  id: '13',
  title: 'À toi de jouer',
  intro: 'Le module final : on relie tout ce que tu as appris. Les connecteurs qui font la différence (att, som, när, och, men…), un dialogue complet à lire à voix haute, et un quiz global pour tester tout le programme A0 → A1/A2.',

  vocab: [
    { sv: 'att', fr: 'à (marque l’infinitif, ex. « att prata » = à parler)' },
    { sv: 'som', fr: 'qui / que / quoi (pronom relatif)' },
    { sv: 'när', fr: 'quand' },
    { sv: 'och', fr: 'et' },
    { sv: 'eller', fr: 'ou' },
    { sv: 'men', fr: 'mais' },
    { sv: 'för att', fr: 'pour (finalité : « pour faire »)' },
    { sv: 'därför', fr: 'c’est pourquoi / donc' },
    { sv: 'kanske', fr: 'peut-être' },
    { sv: 'visst', fr: 'sûr / bien sûr' },
    { sv: 'absolut', fr: 'absolument' },
    { sv: 'okej', fr: 'OK' },
    { sv: 'bra', fr: 'bien / bon' },
    { sv: 'hej!', fr: 'salut !' },
    { sv: 'hej hej!', fr: 'salut salut ! (au revoir)' },
    { sv: 'hörs vi!', fr: 'on se parle !' },
    { sv: 'ses snart!', fr: 'à bientôt !' },
    { sv: 'lycka till!', fr: 'bonne chance !' },
    { sv: 'grattis!', fr: 'bravo ! / félicitations !' },
    { sv: 'tack så mycket', fr: 'merci beaucoup' }
  ],

  grammar: [
    {
      title: '« att » : le petit mot qui ouvre l’infinitif',
      html: `
<p>En suédois, l’infinitif (la « base » du verbe) est précédé de <b>att</b> dans beaucoup de cas :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Det är lätt <b>att</b> lära sig.</td><td>C’est facile à apprendre.</td></tr>
    <tr><td>Det är roligt <b>att</b> prata svenska.</td><td>C’est amusant de parler suédois.</td></tr>
    <tr><td>Jag vill <b>att</b> du kommer.</td><td>Je veux que tu viennes.</td></tr>
    <tr><td>Jag började <b>att</b> läsa.</td><td>J’ai commencé à lire.</td></tr>
  </tbody>
</table>
<p>À l’écrit, « att » est souvent optionnel après des verbes comme börja / vilja / kunna : « Jag började läsa » est tout à fait correct et même plus courant à l’oral.</p>`
    },
    {
      title: '« som » (qui / que) et « när » (quand)',
      html: `
<p>« <b>Som</b> » remplace « qui / que » en français, pour une personne ou une chose :</p>
<ul>
  <li><i>Vem är den kvinna <b>som</b> bor där?</i> — Qui est la femme qui habite là ?</li>
  <li><i>Boken <b>som</b> jag läser är intressant.</i> — Le livre que je lis est intéressant.</li>
  <li><i>Den bil <b>som</b> jag köpte är ny.</i> — La voiture que j’ai achetée est neuve.</li>
</ul>
<p>« <b>När</b> » = quand, pour parler d’un moment :</p>
<ul>
  <li><i>Jag minns dagen <b>när</b> vi träffades.</i> — Je me souviens du jour où nous nous sommes rencontrés.</li>
  <li><i>Ring mig <b>när</b> du kommer.</i> — Appelle-moi quand tu arrives.</li>
</ul>`
    },
    {
      title: 'Les connecteurs : och, eller, men, kanske, visst',
      html: `
<p>Le suédois utilise les connecteurs exactement comme le français :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>och</b></td><td>et</td><td>Jag vill ha kaffe <b>och</b> bröd.</td></tr>
    <tr><td><b>eller</b></td><td>ou</td><td>Kaffe <b>eller</b> te?</td></tr>
    <tr><td><b>men</b></td><td>mais</td><td>Det är billigt, <b>men</b> det är bra.</td></tr>
    <tr><td><b>kanske</b></td><td>peut-être</td><td>Jag vet inte. <b>Kanske</b> imorgon.</td></tr>
    <tr><td><b>visst</b> / <b>absolut</b></td><td>sûr / absolument</td><td><b>Visst!</b> Jag hjälper dig gärna.</td></tr>
  </tbody>
</table>
<p>Attention au piège : « <b>för</b> » = parce que (« Jag städar <b>för</b> jag har gäster »), tandis que « <b>för att</b> » = pour (« Jag studerar <b>för att</b> lära mig svenska »).</p>`
    },
    {
      title: 'À toi de lire : un dialogue complet',
      html: `
<p>Lis ce dialogue à voix haute (ou écoute-le avec le bouton 🔊). C’est un mélange de tout le programme : salutations, futur, passé, météo, voyage.</p>
<table class="vocab-table">
  <thead><tr><th>Personne A</th><th>Personne B</th></tr></thead>
  <tbody>
    <tr><td>Hej! Hur mår du?</td><td>Tack, bra! Och du?</td></tr>
    <tr><td>Bra. Jag ska resa till Stockholm i veckan.</td><td>Kul! Har du bokat hotell?</td></tr>
    <tr><td>Ja, jag har ett rum med två sängar.</td><td>Lycka till! Hörs vi?</td></tr>
    <tr><td>Absolut! Ses snart!</td><td>Hej hej!</td></tr>
  </tbody>
</table>
<p class="dim">Salut ! Ça va ? — Merci, bien ! Et toi ? — Bien. Je vais voyager à Stockholm cette semaine. — Super ! Tu as réservé un hôtel ? — Oui, j’ai une chambre avec deux lits. — Bonne chance ! On se parle ? — Absolument ! À bientôt ! — Salut salut !</p>`
    }
  ],

  exercises: [
    {
      id: 'm13-1', type: 'qcm',
      prompt: 'Det är roligt ___ prata svenska. (de parler)',
      options: ['att', 'som', 'när', 'för'],
      answer: 0,
      speakText: 'Det är roligt att prata svenska.',
      explain: 'Après « det är roligt », l’infinitif est introduit par « att ».'
    },
    {
      id: 'm13-2', type: 'qcm',
      prompt: 'Vem är den man ___ bor i närheten? (qui)',
      options: ['som', 'att', 'när', 'och'],
      answer: 0,
      speakText: 'Vem är den man som bor i närheten?',
      explain: '« Som » = qui / que (pronom relatif). Ici : « le monsieur qui habite à côté ».'
    },
    {
      id: 'm13-3', type: 'qcm',
      prompt: 'Ring mig ___ du kommer. (quand)',
      options: ['när', 'som', 'att', 'eller'],
      answer: 0,
      speakText: 'Ring mig när du kommer.',
      explain: '« När » = quand. « Ring mig när du kommer » = appelle-moi quand tu arrives.'
    },
    {
      id: 'm13-4', type: 'qcm',
      prompt: 'Jag dricker kaffe ___ te. (ou)',
      options: ['eller', 'och', 'men', 'att'],
      answer: 0,
      speakText: 'Jag dricker kaffe eller te.',
      explain: '« Eller » = ou. « Och » = et, « men » = mais.'
    },
    {
      id: 'm13-5', type: 'qcm',
      prompt: 'Det är billigt, ___ det är bra. (mais)',
      options: ['men', 'och', 'eller', 'när'],
      answer: 0,
      speakText: 'Det är billigt, men det är bra.',
      explain: '« Men » = mais (opposition). « Och » = et (ajout).'
    },
    {
      id: 'm13-6', type: 'qcm',
      prompt: 'Jag studerar ___ lära mig svenska. (pour)',
      options: ['för att', 'för', 'när', 'som'],
      answer: 0,
      speakText: 'Jag studerar för att lära mig svenska.',
      explain: '« För att » = pour (finalité). « För » seul = parce que.'
    },
    {
      id: 'm13-7', type: 'qcm',
      prompt: 'Jag städar ___ jag har gäster. (parce que)',
      options: ['för', 'för att', 'att', 'när'],
      answer: 0,
      speakText: 'Jag städar för jag har gäster.',
      explain: '« För » seul = parce que (cause). C’est le piège du module : « för att » = pour (finalité).'
    },
    {
      id: 'm13-8', type: 'qcm',
      prompt: 'Jag vet inte. ___ imorgon.',
      options: ['Kanske', 'Absolut', 'Visst', 'Hej'],
      answer: 0,
      speakText: 'Jag vet inte. Kanske imorgon.',
      explain: '« Kanske » = peut-être. « Visst » / « absolut » = sûr / absolument.'
    },
    {
      id: 'm13-9', type: 'qcm',
      prompt: 'Comment dit-on « à bientôt ! » ?',
      options: ['Ses snart!', 'Hörs vi!', 'Lycka till!', 'Grattis!'],
      answer: 0,
      speakText: 'Ses snart!',
      explain: '« Ses snart » = on se voit bientôt. « Hörs vi » = on se parle (par téléphone).'
    },
    {
      id: 'm13-10', type: 'match',
      prompt: 'Associe chaque connecteur à sa traduction.',
      pairs: [['att', 'à (infinitif)'], ['som', 'qui / que'], ['när', 'quand'], ['och', 'et'], ['eller', 'ou'], ['men', 'mais'], ['kanske', 'peut-être'], ['därför', 'c’est pourquoi']]
    },
    {
      id: 'm13-11', type: 'match',
      prompt: 'Associe chaque formule de politesse à sa traduction.',
      pairs: [['hej!', 'salut !'], ['tack så mycket', 'merci beaucoup'], ['grattis!', 'félicitations !'], ['lycka till!', 'bonne chance !'], ['hörs vi!', 'on se parle !'], ['ses snart!', 'à bientôt !']]
    },
    {
      id: 'm13-12', type: 'match',
      prompt: 'Associe chaque phrase à sa traduction.',
      pairs: [
        ['Hur mår du?', 'Comment vas-tu ?'],
        ['Har du bokat hotell?', 'As-tu réservé un hôtel ?'],
        ['Jag ska resa i veckan.', 'Je pars en voyage cette semaine.'],
        ['Det är lätt att lära sig.', 'C’est facile à apprendre.'],
        ['Den bil som jag köpte är ny.', 'La voiture que j’ai achetée est neuve.'],
        ['Ring mig när du kommer.', 'Appelle-moi quand tu arrives.']
      ]
    },
    {
      id: 'm13-13', type: 'fill',
      prompt: 'Det är lätt ___ lära sig. (à)',
      word: 'att',
      bank: ['att', 'som', 'när', 'men'],
      explain: '« Det är lätt att lära sig » = c’est facile à apprendre. « Att » + infinitif.'
    },
    {
      id: 'm13-14', type: 'fill',
      prompt: 'Boken ___ jag läser är intressant. (que)',
      word: 'som',
      bank: ['som', 'att', 'när', 'och'],
      explain: '« Som » = que / qui : « le livre que je lis ».'
    },
    {
      id: 'm13-15', type: 'fill',
      prompt: 'Jag minns dagen ___ vi träffades. (où / quand)',
      word: 'när',
      bank: ['när', 'som', 'att', 'eller'],
      explain: '« När » = quand / où (temps) : « le jour où nous nous sommes rencontrés ».'
    },
    {
      id: 'm13-16', type: 'fill',
      prompt: 'Kaffe ___ te? (ou)',
      word: 'eller',
      bank: ['eller', 'och', 'men', 'för'],
      explain: '« Eller » = ou (choix). « Och » = et, « men » = mais.'
    },
    {
      id: 'm13-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Det är roligt att prata svenska.',
      options: [
        'C’est amusant de parler suédois.',
        'C’est facile d’apprendre le suédois.',
        'Je parle suédois tous les jours.',
        'Le suédois est une belle langue.'
      ],
      answer: 0,
      explain: '« Roligt » = amusant (de « rolig » = drôle / amusant), « att prata » = de parler, « svenska » = le suédois.'
    },
    {
      id: 'm13-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Ring mig när du kommer.',
      options: [
        'Appelle-moi quand tu arrives.',
        'Je t’appelle demain.',
        'Où es-tu ?',
        'Viens quand tu veux.'
      ],
      answer: 0,
      explain: '« Ring » = appelle (impératif), « mig » = moi, « när du kommer » = quand tu arrives.'
    },
    {
      id: 'm13-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Hej! Hur mår du? Tack, bra! Ses snart!',
      options: [
        'Salut ! Ça va ? Merci, bien ! À bientôt !',
        'Salut ! Comment vas-tu ? J’ai froid. On se parle !',
        'Bonjour ! C’est qui ? Tâchons d’y aller !',
        'Salut ! Tout va mal. À demain !'
      ],
      answer: 0,
      explain: '« Hur mår du? » = comment vas-tu ? « Ses snart » = à bientôt.'
    },
    {
      id: 'm13-20', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'kanske',
      explain: 'K-A-N-S-K-E : « kanske » (peut-être).'
    },
    {
      id: 'm13-21', type: 'dictee',
      prompt: 'Écoute et écris le mot (7 lettres).',
      text: 'grattis',
      explain: 'G-R-A-T-T-I-S : « grattis » (félicitations !).'
    },
    {
      id: 'm13-22', type: 'dictee',
      prompt: 'Écoute et écris le mot (7 lettres).',
      text: 'absolut',
      explain: 'A-B-S-O-L-U-T : « absolut » (absolument).'
    },
    {
      id: 'm13-23', type: 'translate',
      fr: 'C’est facile à apprendre.',
      answer: 'Det är lätt att lära sig.',
      accept: ['Det är lätt att lära sig.'],
      speakText: 'Det är lätt att lära sig.',
      explain: '« Det är lätt » = c’est facile, « att lära sig » = à apprendre.'
    },
    {
      id: 'm13-24', type: 'translate',
      fr: 'Appelle-moi quand tu arrives.',
      answer: 'Ring mig när du kommer.',
      accept: ['Ring mig när du kommer.'],
      speakText: 'Ring mig när du kommer.',
      explain: '« Ring mig » = appelle-moi, « när du kommer » = quand tu arrives.'
    },
    {
      id: 'm13-25', type: 'translate',
      fr: 'Je vais apprendre le suédois pour voyager.',
      answer: 'Jag ska lära mig svenska för att resa.',
      accept: ['Jag ska lära mig svenska för att resa.'],
      speakText: 'Jag ska lära mig svenska för att resa.',
      explain: '« Ska » = futur, « lära mig » = apprendre, « för att resa » = pour voyager.'
    }
  ]
};
