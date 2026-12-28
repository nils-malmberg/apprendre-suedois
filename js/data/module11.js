/* ============================================================
   Module 11 — Le temps et les dates
   ============================================================ */
window.Module11 = {
  id: '11',
  title: 'Temps & dates',
  intro: 'Dire l’heure, donner des rendez-vous, parler des jours de la semaine et des mois. Deux prépositions à retenir : « på » pour les jours, « i » pour les mois et les années.',

  vocab: [
    { sv: 'klockan', fr: 'l’heure (dans les expressions horaires)' },
    { sv: 'en timme', fr: 'une heure' },
    { sv: 'en halv timme', fr: 'une demi-heure' },
    { sv: 'nu', fr: 'maintenant' },
    { sv: 'idag', fr: 'aujourd’hui' },
    { sv: 'imorgon', fr: 'demain' },
    { sv: 'igår', fr: 'hier' },
    { sv: 'måndag', fr: 'lundi' },
    { sv: 'tisdag', fr: 'mardi' },
    { sv: 'onsdag', fr: 'mercredi' },
    { sv: 'torsdag', fr: 'jeudi' },
    { sv: 'fredag', fr: 'vendredi' },
    { sv: 'lördag', fr: 'samedi' },
    { sv: 'söndag', fr: 'dimanche' },
    { sv: 'i veckan', fr: 'cette semaine' },
    { sv: 'nästa vecka', fr: 'la semaine prochaine' },
    { sv: 'i förra veckan', fr: 'la semaine dernière' },
    { sv: 'månad', fr: 'mois' },
    { sv: 'år', fr: 'an' },
    { sv: 'januari', fr: 'janvier' },
    { sv: 'juni', fr: 'juin' },
    { sv: 'augusti', fr: 'août' },
    { sv: 'december', fr: 'décembre' },
    { sv: 'födelsedag', fr: 'anniversaire (jour de naissance)' }
  ],

  grammar: [
    {
      title: 'Dire l’heure : klockan + nombre',
      html: `
<p>En suédois, on annonce l’heure avec <b>klockan</b> (l’heure) :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Klockan är <b>två</b>.</td><td>Il est deux heures.</td></tr>
    <tr><td>Klockan är <b>två och fem</b>.</td><td>Il est deux heures cinq.</td></tr>
    <tr><td>Klockan är <b>halv tre</b>.</td><td>Il est deux heures trente (demi-trois).</td></tr>
    <tr><td>Klockan är <b>kvart i fyra</b>.</td><td>Il est trois heures quarante-cinq (un quart avant quatre).</td></tr>
  </tbody>
</table>
<p>Pour poser la question :</p>
<ul>
  <li><i><b>Vilken tid är det?</b></i> — Quelle heure est-il ?</li>
  <li><i><b>Är det klockan två?</b></i> — Sont-il deux heures ? (question oui/non : le verbe « är » passe en tête, inversion sujet/verbe)</li>
</ul>`
    },
    {
      title: 'Les jours, les mois et les dates : på / i / den',
      html: `
<p>Trois prépositions, trois situations — c’est tout :</p>
<ul>
  <li><b>på</b> + jour de la semaine : <i>Vi ses <b>på</b> måndag.</i> (On se voit lundi.)</li>
  <li><b>i</b> + mois / saison / année : <i>Jag åker till Paris <b>i</b> augusti.</i> (Je pars à Paris en août.) · <i><b>i</b> 2026</i> (en 2026)</li>
  <li><b>den</b> + nombre + mois = date : <i>Jag har födelsedagen <b>den</b> 12 mars.</i> (J’ai l’anniversaire le 12 mars.)</li>
</ul>
<p>« Idag är det måndag » = aujourd’hui, c’est lundi (structure « det är » + jour). « Imorgon är det fredag » = demain, c’est vendredi.</p>`
    },
    {
      title: 'La fréquence : varje, alltid, ibland, aldrig',
      html: `
<p>Pour parler de tes habitudes :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>varje</b> (jour)</td><td>chaque</td><td>Jag dricker kaffe <b>varje</b> morgon.</td></tr>
    <tr><td><b>alltid</b></td><td>toujours</td><td>Jag är där <b>alltid</b>.</td></tr>
    <tr><td><b>ibland</b></td><td>parfois</td><td>Vi ses <b>ibland</b>.</td></tr>
    <tr><td><b>ofta</b></td><td>souvent</td><td>Jag tränar <b>ofta</b>.</td></tr>
    <tr><td><b>aldrig</b></td><td>jamais</td><td>Jag äter aldrig glass.</td></tr>
  </tbody>
</table>
<p>Ces adverbes vont en fin de phrase, après le complément : <i>Jag träffar min mamma varje <b>söndag</b>.</i> (Je vois ma mère chaque dimanche.)</p>`
    }
  ],

  exercises: [
    {
      id: 'm11-1', type: 'qcm',
      prompt: 'Klockan är ___. (14h30)',
      options: ['halv tre', 'halv två', 'kvart i två', 'två'],
      answer: 0,
      speakText: 'Klockan är halv tre.',
      explain: '« Halv tre » = demi-trois = 14h30. En suédois, on compte par rapport à l’heure qui arrive.'
    },
    {
      id: 'm11-2', type: 'qcm',
      prompt: 'Klockan är kvart i ___. (15h45)',
      options: ['fyra', 'tre', 'fem', 'två'],
      answer: 0,
      speakText: 'Klockan är kvart i fyra.',
      explain: '« Kvart i fyra » = un quart avant quatre = 15h45.'
    },
    {
      id: 'm11-3', type: 'qcm',
      prompt: 'Idag är det ___. (samedi)',
      options: ['lördag', 'söndag', 'måndag', 'torsdag'],
      answer: 0,
      speakText: 'Idag är det lördag.',
      explain: '« Lördag » = samedi. Structure : « idag är det » + jour.'
    },
    {
      id: 'm11-4', type: 'qcm',
      prompt: 'Jag har födelsedagen den 5 ___. (juin)',
      options: ['juni', 'juli', 'augusti', 'månad'],
      answer: 0,
      speakText: 'Jag har födelsedagen den femte juni.',
      explain: '« Den » + nombre + mois = une date. « Juni » = juin.'
    },
    {
      id: 'm11-5', type: 'qcm',
      prompt: 'Vi ses ___ måndag. (préposition devant un jour)',
      options: ['på', 'i', 'den', 'om'],
      answer: 0,
      speakText: 'Vi ses på måndag.',
      explain: 'Avant un jour de la semaine : « på ». « Vi ses på måndag » = on se voit lundi.'
    },
    {
      id: 'm11-6', type: 'qcm',
      prompt: 'Jag dricker kaffe ___ morgon. (chaque)',
      options: ['varje', 'en', 'alla', 'vissa'],
      answer: 0,
      speakText: 'Jag dricker kaffe varje morgon.',
      explain: '« Varje » = chaque (avant un nom singulier). « Varje morgon » = chaque matin.'
    },
    {
      id: 'm11-7', type: 'qcm',
      prompt: 'Jag var på semester ___ veckan. (dernière)',
      options: ['i förra', 'i nästa', 'på', 'den'],
      answer: 0,
      speakText: 'Jag var på semester i förra veckan.',
      explain: '« I förra veckan » = la semaine dernière (passé). « Nästa vecka » = la semaine prochaine.'
    },
    {
      id: 'm11-8', type: 'qcm',
      prompt: 'Jag ska till Paris ___ augusti. (préposition devant un mois)',
      options: ['i', 'på', 'den', 'om'],
      answer: 0,
      speakText: 'Jag ska till Paris i augusti.',
      explain: 'Avant un mois (ou une année) : « i ». « I augusti » = en août.'
    },
    {
      id: 'm11-9', type: 'match',
      prompt: 'Associe chaque jour de la semaine à sa traduction.',
      pairs: [['måndag', 'lundi'], ['tisdag', 'mardi'], ['onsdag', 'mercredi'], ['torsdag', 'jeudi'], ['fredag', 'vendredi'], ['lördag', 'samedi'], ['söndag', 'dimanche']]
    },
    {
      id: 'm11-10', type: 'match',
      prompt: 'Associe chaque mois à sa traduction.',
      pairs: [['januari', 'janvier'], ['mars', 'mars'], ['maj', 'mai'], ['augusti', 'août'], ['oktober', 'octobre'], ['december', 'décembre']]
    },
    {
      id: 'm11-11', type: 'match',
      prompt: 'Associe chaque expression de temps à sa traduction.',
      pairs: [['nu', 'maintenant'], ['idag', 'aujourd’hui'], ['imorgon', 'demain'], ['igår', 'hier'], ['varje dag', 'chaque jour'], ['ibland', 'parfois'], ['alltid', 'toujours'], ['aldrig', 'jamais']]
    },
    {
      id: 'm11-12', type: 'fill',
      prompt: 'Klockan är halv ___. (17h30)',
      word: 'fyra',
      bank: ['fyra', 'fem', 'sex', 'två'],
      explain: '« Halv fyra » = demi-quatre = 17h30. On vise toujours l’heure suivante.'
    },
    {
      id: 'm11-13', type: 'fill',
      prompt: 'Jag har födelsedagen den 15 ___. (juillet)',
      word: 'juli',
      bank: ['juli', 'juni', 'augusti', 'mars'],
      explain: '« Juli » = juillet. Date : « den » + nombre + mois.'
    },
    {
      id: 'm11-14', type: 'fill',
      prompt: '___ söndag ska jag städa. (Le)',
      word: 'På',
      bank: ['På', 'I', 'Den', 'Om'],
      explain: 'Jour de la semaine → « på ». « På söndag » = le dimanche (prochain, en général).'
    },
    {
      id: 'm11-15', type: 'fill',
      prompt: 'Jag tränar ___ vecka. (chaque)',
      word: 'varje',
      bank: ['varje', 'en', 'alla', 'vissa'],
      explain: '« Varje vecka » = chaque semaine. « Alla » serait pour le pluriel : « alla veckor ».'
    },
    {
      id: 'm11-16', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Klockan är två och fem.',
      options: [
        'Il est deux heures cinq.',
        'Il est deux heures trente.',
        'Il est cinq heures deux.',
        'Il est deux heures moins cinq.'
      ],
      answer: 0,
      explain: '« Två och fem » = deux heures cinq.'
    },
    {
      id: 'm11-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Imorgon är det fredag.',
      options: [
        'Demain, c’est vendredi.',
        'Hier, c’était vendredi.',
        'Aujourd’hui, c’est vendredi.',
        'Après-demain, c’est vendredi.'
      ],
      answer: 0,
      explain: '« Imorgon » = demain. « Det är fredag » = c’est vendredi.'
    },
    {
      id: 'm11-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag har födelsedagen i juni.',
      options: [
        'Mon anniversaire est en juin.',
        'Mon anniversaire est en juillet.',
        'Je suis né en juin.',
        'Mon anniversaire est le 6 juin.'
      ],
      answer: 0,
      explain: '« Födelsedag » = anniversaire. « I juni » = en juin.'
    },
    {
      id: 'm11-19', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'måndag',
      explain: 'M-Å-N-D-A-G : « måndag » (lundi).'
    },
    {
      id: 'm11-20', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'lördag',
      explain: 'L-Ö-R-D-A-G : « lördag » (samedi).'
    },
    {
      id: 'm11-21', type: 'dictee',
      prompt: 'Écoute et écris le mot (8 lettres).',
      text: 'december',
      explain: 'D-E-C-E-M-B-E-R : « december » (décembre).'
    },
    {
      id: 'm11-22', type: 'translate',
      fr: 'Il est deux heures trente.',
      answer: 'Klockan är halv tre.',
      accept: ['Klockan är halv tre.', 'Klockan är två och trettio.'],
      speakText: 'Klockan är halv tre.',
      explain: '« Halv tre » = demi-trois = 14h30. On peut aussi dire « två och trettio ».'
    },
    {
      id: 'm11-23', type: 'translate',
      fr: 'Demain, c’est lundi.',
      answer: 'Imorgon är det måndag.',
      accept: ['Imorgon är det måndag.'],
      speakText: 'Imorgon är det måndag.',
      explain: '« Imorgon » = demain. Structure « det är » + jour de la semaine.'
    },
    {
      id: 'm11-24', type: 'translate',
      fr: 'Je travaille le lundi et le vendredi.',
      answer: 'Jag arbetar på måndag och fredag.',
      accept: ['Jag arbetar på måndag och fredag.'],
      speakText: 'Jag arbetar på måndag och fredag.',
      explain: 'Jours de la semaine → « på ». Le « och » suffit pour le deuxième jour.'
    },
    {
      id: 'm11-25', type: 'translate',
      fr: 'Mon anniversaire est le 12 mars.',
      answer: 'Jag har födelsedagen den 12 mars.',
      accept: ['Jag har födelsedagen den 12 mars.', 'Min födelsedag är den 12 mars.'],
      speakText: 'Jag har födelsedagen den tolfte mars.',
      explain: 'Date : « den » + nombre + mois. « Födelsedag » = anniversaire.'
    }
  ]
};
