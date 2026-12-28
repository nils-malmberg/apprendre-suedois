/* ============================================================
   Module 16 — Travail et opinions  [A2]
   ============================================================ */
window.Module16 = {
  id: '16',
  title: 'Travail & opinions',
  intro: 'Parler de ton métier, de ton travail et donner ton avis : « jag tycker att det är bra » (je pense que c’est bien), « jag håller med » (je suis d’accord), « jag ansöker om ett jobb » (je postule à un poste). Les métiers, le vocabulaire du travail, et les expressions des opinions en suédois.',

  vocab: [
    { sv: 'läkare', fr: 'médecin' },
    { sv: 'lärare', fr: 'enseignant' },
    { sv: 'ingenjör', fr: 'ingénieur' },
    { sv: 'jurist', fr: 'juriste' },
    { sv: 'sjuksköterska', fr: 'infirmier(ère)' },
    { sv: 'kock', fr: 'cuisinier' },
    { sv: 'arkitekt', fr: 'architecte' },
    { sv: 'programmerare', fr: 'programmeur' },
    { sv: 'chef', fr: 'chef / patron' },
    { sv: 'kollega', fr: 'collègue' },
    { sv: 'arbete', fr: 'travail' },
    { sv: 'arbetsplats', fr: 'lieu de travail' },
    { sv: 'lön', fr: 'salaire' },
    { sv: 'ansöka om', fr: 'postuler à' },
    { sv: 'anställa', fr: 'embaucher' },
    { sv: 'arbetslös', fr: 'sans emploi (au chômage)' },
    { sv: 'pension', fr: 'retraite' },
    { sv: 'möte', fr: 'réunion' },
    { sv: 'tycka', fr: 'trouver / penser' },
    { sv: 'tycka om', fr: 'aimer' },
    { sv: 'mena', fr: 'vouloir dire' },
    { sv: 'hålla med', fr: 'être d’accord' },
    { sv: 'i min mening', fr: 'à mon avis' },
    { sv: 'jobba', fr: 'travailler' }
  ],

  grammar: [
    {
      title: 'Les métiers : « vara » + profession',
      html: `
<p>En suédois, on dit simplement <b>« je suis + métier »</b>, sans article ni genre. Le métier ne change pas selon que c’est un homme ou une femme :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Hon är <b>läkare</b>.</td><td>Elle est médecin.</td></tr>
    <tr><td>Han är <b>lärare</b>.</td><td>Il est enseignant.</td></tr>
    <tr><td>Vi är <b>ingenjörer</b>.</td><td>Nous sommes ingénieurs. (pluriel)</td></tr>
    <tr><td>Hon jobbar som <b>kock</b>.</td><td>Elle travaille en tant que cuisinière.</td></tr>
  </tbody>
</table>
<p>« Jobba som + métier » = travailler en tant que… Le pluriel des métiers suit les règles normales (läkare → läkare, lärare → lärare, ingenjör → ingenjörer).</p>`
    },
    {
      title: '« Tycka att » : je pense que…',
      html: `
<p>Pour donner ton opinion sur quelque chose, on utilise <b>« tycka att »</b> (= penser que) suivi d’une phrase complète :</p>
<ul>
  <li><i>Jag <b>tycker att</b> det är bra.</i> — Je pense que c’est bien.</li>
  <li><i>Hon <b>tycker att</b> det är en bra idé.</i> — Elle pense que c’est une bonne idée.</li>
  <li><i>Jag <b>tycker inte att</b> det är rätt.</i> — Je ne pense pas que ce soit bien. (négation = « inte » avant « att »)</li>
</ul>
<p>« Tycka att » + phrase = <b>je pense que</b> (opinion). Ne confonds pas avec « tycka om » (voir ci-dessous) !</p>`
    },
    {
      title: '« Tycka om » : j’aime…',
      html: `
<p>« Tycka om » + un nom = <b>j’aime</b> (comme en français « je trouve que… ») :</p>
<ul>
  <li><i>Jag <b>tycker om</b> kaffe.</i> — J’aime le café.</li>
  <li><i>Hon <b>tycker om</b> att läsa.</i> — Elle aime lire.</li>
  <li><i>Jag <b>tycker inte om</b> att resa.</i> — Je n’aime pas voyager.</li>
</ul>
<p>« Tycka om » + « att » + infinitif = aimer faire quelque chose. C’est plus doux que « älska » (adorer).</p>`
    },
    {
      title: '« Hålla med » et les expressions d’opinion',
      html: `
<p><b>Hålla med</b> = être d’accord (avec quelqu’un) :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Jag <b>håller med</b>.</td><td>Je suis d’accord.</td></tr>
    <tr><td>Jag <b>håller inte med</b>.</td><td>Je ne suis pas d’accord.</td></tr>
    <tr><td>Jag håller med <b>dig</b>.</td><td>Je suis d’accord avec toi.</td></tr>
    <tr><td><b>I min mening</b> är det rätt.</td><td>À mon avis, c’est juste.</td></tr>
  </tbody>
</table>
<p>Autres expressions : « det är inte så » (ce n’est pas comme ça), « jag menar att… » (je veux dire que…), « på allvar? » (vraiment ?).</p>`
    },
    {
      title: 'Rechercher un emploi',
      html: `
<p>Le vocabulaire pour chercher et trouver un travail :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Jag vill <b>ansöka om</b> ett jobb.</td><td>Je veux postuler à un poste.</td></tr>
    <tr><td>Hon <b>fick</b> ett nytt jobb. (passé)</td><td>Elle a trouvé un nouvel emploi.</td></tr>
    <tr><td>Vi har ett <b>möte</b> klockan nio.</td><td>Nous avons une réunion à neuf heures.</td></tr>
    <tr><td>Min <b>chef</b> heter Anna.</td><td>Ma chef s’appelle Anna.</td></tr>
    <tr><td>Han är <b>arbetslös</b>.</td><td>Il est au chômage.</td></tr>
  </tbody>
</table>
<p>« Ansöka om » = postuler à (om est toujours présent). « Få ett jobb » = trouver un travail (få = obtenir).</p>`
    }
  ],

  exercises: [
    {
      id: 'm16-1', type: 'qcm',
      prompt: 'Hon är ___. (enseignante)',
      options: ['lärare', 'läkare', 'ingenjör', 'kock'],
      answer: 0,
      speakText: 'Hon är lärare.',
      explain: '« Lärare » = enseignant. On dit « hon är lärare » (pas d’article), que ce soit un homme ou une femme.'
    },
    {
      id: 'm16-2', type: 'qcm',
      prompt: 'Jag ___ att det är bra. (pense que)',
      options: ['tycker', 'tycker om', 'menar', 'håller'],
      answer: 0,
      speakText: 'Jag tycker att det är bra.',
      explain: '« Tycka att » + phrase = je pense que… C’est l’expression d’opinion n°1.'
    },
    {
      id: 'm16-3', type: 'qcm',
      prompt: 'Jag ___ kaffe. (aime)',
      options: ['tycker om', 'tycker', 'menar', 'håller'],
      answer: 0,
      speakText: 'Jag tycker om kaffe.',
      explain: '« Tycka om » + nom = j’aime. « Tycker » seul (sans « om ») ne marche pas ici !'
    },
    {
      id: 'm16-4', type: 'qcm',
      prompt: 'Jag ___ med dig. (suis d’accord avec toi)',
      options: ['håller', 'tycker', 'menar', 'är'],
      answer: 0,
      speakText: 'Jag håller med dig.',
      explain: '« Hålla med » = être d’accord. « Jag håller med dig » = je suis d’accord avec toi.'
    },
    {
      id: 'm16-5', type: 'qcm',
      prompt: 'Han jobbar som ___. (ingénieur)',
      options: ['ingenjör', 'arbete', 'lön', 'chef'],
      answer: 0,
      speakText: 'Han jobbar som ingenjör.',
      explain: '« Jobba som + métier » = travailler en tant que…'
    },
    {
      id: 'm16-6', type: 'qcm',
      prompt: 'Jag vill ___ om ett jobb. (postuler à)',
      options: ['ansöka', 'anställa', 'tycka', 'hålla'],
      answer: 0,
      speakText: 'Jag vill ansöka om ett jobb.',
      explain: '« Ansöka om » = postuler à. « Anställa » = embaucher (l’inverse !).'
    },
    {
      id: 'm16-7', type: 'qcm',
      prompt: '___ mening är det en bra idé. (À mon avis)',
      options: ['I min', 'I dig', 'I mig', 'I sina'],
      answer: 0,
      speakText: 'I min mening är det en bra idé.',
      explain: '« I min mening » = à mon avis. « I din mening » = à ton avis.'
    },
    {
      id: 'm16-8', type: 'qcm',
      prompt: 'Min ___ heter Anna. (collègue)',
      options: ['kollega', 'chef', 'lön', 'pension'],
      answer: 0,
      speakText: 'Min kollega heter Anna.',
      explain: '« Kollega » = collègue (en kollega). « Min » = mon / ma (avec un nom en-).'
    },
    {
      id: 'm16-9', type: 'match',
      prompt: 'Associe chaque métier à sa traduction.',
      pairs: [
        ['läkare', 'médecin'],
        ['lärare', 'enseignant'],
        ['ingenjör', 'ingénieur'],
        ['jurist', 'juriste'],
        ['kock', 'cuisinier'],
        ['arkitekt', 'architecte']
      ]
    },
    {
      id: 'm16-10', type: 'match',
      prompt: 'Associe chaque mot du travail à sa traduction.',
      pairs: [
        ['arbete', 'travail'],
        ['lön', 'salaire'],
        ['chef', 'patron / chef'],
        ['kollega', 'collègue'],
        ['möte', 'réunion'],
        ['pension', 'retraite']
      ]
    },
    {
      id: 'm16-11', type: 'match',
      prompt: 'Associe chaque expression d’opinion à sa traduction.',
      pairs: [
        ['tycka att', 'penser que'],
        ['tycka om', 'aimer'],
        ['mena', 'vouloir dire'],
        ['hålla med', 'être d’accord'],
        ['i min mening', 'à mon avis']
      ]
    },
    {
      id: 'm16-12', type: 'match',
      prompt: 'Associe chaque phrase à sa traduction.',
      pairs: [
        ['Hon är lärare.', 'Elle est enseignante.'],
        ['Han jobbar som ingenjör.', 'Il travaille en tant qu’ingénieur.'],
        ['Jag tycker att det är bra.', 'Je pense que c’est bien.'],
        ['Jag tycker om kaffe.', 'J’aime le café.'],
        ['Jag håller inte med.', 'Je ne suis pas d’accord.'],
        ['Jag vill ansöka om ett jobb.', 'Je veux postuler à un poste.']
      ]
    },
    {
      id: 'm16-13', type: 'fill',
      prompt: 'Jag tycker ___ det är bra. (que)',
      word: 'att',
      bank: ['att', 'om', 'med', 'för'],
      explain: '« Tycka att » = penser que. L’infinitif / la clause est introduite par « att ».'
    },
    {
      id: 'm16-14', type: 'fill',
      prompt: 'Jag tycker ___ kaffe. (de)',
      word: 'om',
      bank: ['om', 'att', 'med', 'på'],
      explain: '« Tycka om » = aimer. Avec un nom : « jag tycker om kaffe ».'
    },
    {
      id: 'm16-15', type: 'fill',
      prompt: 'Jag håller ___ dig. (avec toi)',
      word: 'med',
      bank: ['med', 'om', 'att', 'på'],
      explain: '« Hålla med » = être d’accord (avec quelqu’un).'
    },
    {
      id: 'm16-16', type: 'fill',
      prompt: 'Han jobbar som ___. (ingénieur)',
      word: 'ingenjör',
      bank: ['ingenjör', 'arbete', 'lön', 'chef'],
      explain: '« Ingenjör » = ingénieur. « Jobba som » = travailler en tant que.'
    },
    {
      id: 'm16-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Hon är läkare.',
      options: [
        'Elle est médecin.',
        'Elle est enseignant.',
        'Elle travaille en pharmacie.',
        'Elle est infirmière.'
      ],
      answer: 0,
      explain: '« Hon är läkare » = elle est médecin.'
    },
    {
      id: 'm16-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag tycker att det är en bra idé.',
      options: [
        'Je pense que c’est une bonne idée.',
        'J’aime les bonnes idées.',
        'Je veux dire que c’est une idée.',
        'Je suis d’accord avec cette idée.'
      ],
      answer: 0,
      explain: '« Tycker att » = je pense que. « En bra idé » = une bonne idée.'
    },
    {
      id: 'm16-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag håller inte med.',
      options: [
        'Je ne suis pas d’accord.',
        'Je suis d’accord.',
        'Je ne pense pas.',
        'Je ne peux pas venir.'
      ],
      answer: 0,
      explain: '« Hålla inte med » = ne pas être d’accord.'
    },
    {
      id: 'm16-20', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag ska ansöka om ett jobb.',
      options: [
        'Je vais postuler à un poste.',
        'Je vais embaucher quelqu’un.',
        'Je vais chercher un bureau.',
        'Je vais demander une augmentation.'
      ],
      answer: 0,
      explain: '« Ska » = futur, « ansöka om ett jobb » = postuler à un poste.'
    },
    {
      id: 'm16-21', type: 'dictee',
      prompt: 'Écoute et écris le mot (7 lettres).',
      text: 'kollega',
      explain: 'K-O-L-L-E-G-A : « kollega » (collègue).'
    },
    {
      id: 'm16-22', type: 'dictee',
      prompt: 'Écoute et écris le mot (8 lettres).',
      text: 'ingenjör',
      explain: 'I-N-G-E-N-J-Ö-R : « ingenjör » (ingénieur). Attention à « ö ».'
    },
    {
      id: 'm16-23', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'arbete',
      explain: 'A-R-B-E-T-E : « arbete » (travail).'
    },
    {
      id: 'm16-24', type: 'translate',
      fr: 'Elle est enseignante.',
      answer: 'Hon är lärare.',
      accept: ['Hon är lärare.'],
      speakText: 'Hon är lärare.',
      explain: '« Vara + métier » sans article. « Lärare » = enseignant (même mot pour homme et femme).'
    },
    {
      id: 'm16-25', type: 'translate',
      fr: 'Je pense que c’est bien.',
      answer: 'Jag tycker att det är bra.',
      accept: ['Jag tycker att det är bra.'],
      speakText: 'Jag tycker att det är bra.',
      explain: '« Tycker att » = je pense que, « det är bra » = c’est bien.'
    },
    {
      id: 'm16-26', type: 'translate',
      fr: 'J’aime le café.',
      answer: 'Jag tycker om kaffe.',
      accept: ['Jag tycker om kaffe.', 'Jag gillar kaffe.'],
      speakText: 'Jag tycker om kaffe.',
      explain: '« Tycker om » = j’aime. « Kaffe » est un nom ett- (pas d’article ici).'
    },
    {
      id: 'm16-27', type: 'translate',
      fr: 'Je ne suis pas d’accord.',
      answer: 'Jag håller inte med.',
      accept: ['Jag håller inte med.'],
      speakText: 'Jag håller inte med.',
      explain: '« Hålla inte med » = ne pas être d’accord. La négation « inte » se place avant « med ».'
    },
    {
      id: 'm16-28', type: 'translate',
      fr: 'Je veux postuler à un poste.',
      answer: 'Jag vill ansöka om ett jobb.',
      accept: ['Jag vill ansöka om ett jobb.'],
      speakText: 'Jag vill ansöka om ett jobb.',
      explain: '« Vilja » = vouloir, « ansöka om » = postuler à, « ett jobb » = un poste.'
    }
  ]
};
