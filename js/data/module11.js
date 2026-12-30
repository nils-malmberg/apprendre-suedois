/* ============================================================
   Module 11 — Svenskar & leurs vanor (Kapitel 11)
   ============================================================ */
window.Module11 = {
  id: '11',
  title: 'Svenskar & leurs vanor',
  intro: 'Faits de société, traditions et habitudes nationales — plus les constructions « aussi / non plus » (också / heller). L’équivalent du Kapitel 11 de Rivstart A1+A2.',

  vocab: [
    { sv: 'också', fr: 'aussi, également (après le verbe)' },
    { sv: 'heller', fr: '(ne)…plus (dans « inte…heller »)' },
    { sv: 'svensk', fr: 'suédois, suédoise' },
    { sv: 'svenskar', fr: 'Suédois (pluriel)' },
    { sv: 'fika', fr: 'la pause café et gâteau (institution !)' },
    { sv: 'kanelbulle', fr: 'pain à la cannelle' },
    { sv: 'kaffe', fr: 'café' },
    { sv: 'te', fr: 'thé' },
    { sv: 'midsommar', fr: 'la mi-été (fête du 21 juin environ)' },
    { sv: 'lucia', fr: 'Saint Lucia (fête du 13 décembre)' },
    { sv: 'jul', fr: 'Noël' },
    { sv: 'påsk', fr: 'Pâques' },
    { sv: 'nationaldag', fr: 'fête nationale (le 6 juni)' },
    { sv: 'sommar', fr: 'été' },
    { sv: 'vinter', fr: 'hiver' },
    { sv: 'snö', fr: 'neige' },
    { sv: 'sol', fr: 'soleil' },
    { sv: 'mysigt', fr: 'cosy, agréable (det är mysigt)' },
    { sv: 'lagom', fr: 'juste ce qu’il faut (l’idéal suédois)' },
    { sv: 'tradition', fr: 'tradition' },
    { sv: 'fest', fr: 'fête, soirée' },
    { sv: 'glass', fr: 'glace (glacé)' },
    { sv: 'helg', fr: 'week-end' },
    { sv: 'fredagsmys', fr: 'soirée cosy à la maison le vendredi' },
  ],

  grammar: [
    {
      title: 'Aussi : le placement de « också »',
      html: `
  <p><strong>också</strong> = aussi, également. Contrairement au français, il se place <strong>après le verbe</strong>, jamais en première position :</p>
  <ul>
    <li><em>Jag är <strong>också</strong> svensk.</em> (Je suis suédois aussi.)</li>
    <li><em>Jag dricker <strong>också</strong> kaffe.</em> (Je bois du café aussi.)</li>
    <li><em>Vi bor <strong>också</strong> i Malmö.</em> (Nous habitons à Malmö aussi.)</li>
  </ul>
  <p>⚠️ Jamais «<Också jag dricker kaffe>» — en suédois, la première position est réservée au sujet ou à un autre élément.</p>
  <p>En réponse courte, on peut dire simplement : <em>Jag också.</em> (Moi aussi.)</p>`
    },
    {
      title: 'Non plus : « heller » et la négation',
      html: `
  <p>Pour dire « moi non plus », on répond à une phrase négative :</p>
  <ul>
    <li><em>Jag är <strong>inte</strong> svensk. — <strong>Inte</strong> jag <strong>heller</strong>.</em> (Moi non plus.)</li>
    <li><em>Jag dricker <strong>inte</strong> kaffe. — <strong>Inte</strong> jag <strong>heller</strong>.</em></li>
  </ul>
  <p>⚠️ « Jag inte heller » est <strong>FAUX</strong> : la réponse courte figée est <em>Inte jag heller.</em></p>
  <p>Récapitulatif : phrase affirmative → <em>Jag också.</em> ; phrase négative → <em>Inte jag heller.</em></p>`
    },
    {
      title: 'Les fêtes et traditions',
      html: `
  <p>Les Suédois et les Suédoises fêtent des fêtes spéciales toute l’année :</p>
  <ul>
    <li><strong>lucia</strong> (13 december) : chants et lumières — <em>Man firar lucia med sånger och ljus.</em></li>
    <li><strong>midsommar</strong> (en juni) : la mi-été — <em>Man dansar runt midsommarstången.</em> (on danse autour du mât de mi-été)</li>
    <li><strong>nationaldag</strong> (6 juni) : la fête nationale</li>
    <li><strong>jul</strong> (december) : Noël — <em>Julen firas den 24 december.</em></li>
    <li><strong>påsk</strong> (i våren) : Pâques</li>
  </ul>
  <p>Et tous les jours, il y a le <strong>fika</strong> : <em>Vi tar en fika klockan tre.</em> (On prend le café de quinze heures.) C’est une véritable institution nationale !</p>`
    },
    {
      title: 'Le pluriel des noms (2)',
      html: `
  <p>Le Kapitel 11 présente des mots très suédois. Voici leur pluriel :</p>
  <table>
    <tr><th>Singulier</th><th>Pluriel</th><th>Français</th></tr>
    <tr><td>en sambo</td><td>sambor</td><td>un・e conjoints(e) (on vit ensemble)</td></tr>
    <tr><td>en singel</td><td>singlar</td><td>célibataire</td></tr>
    <tr><td>en vän</td><td>vänner</td><td>ami(e)</td></tr>
    <tr><td>en middag</td><td>middagar</td><td>dîner</td></tr>
    <tr><td>en krog</td><td>krogar</td><td>restaurant</td></tr>
    <tr><td>ett barn</td><td>barn</td><td>un enfant</td></tr>
    <tr><td>en familj</td><td>familjer</td><td>une famille</td></tr>
    <tr><td>en idé</td><td>idéer</td><td>une idée</td></tr>
    <tr><td>en hund</td><td>hundar</td><td>un chien</td></tr>
  </table>
  <p>⚠️ <strong>barn</strong> est invariable au pluriel : <em>ett barn → två barn</em> (le défini : <em>barnen</em>). Et <strong>idé → idéer</strong> : après une voyelle, on ajoute simplement -r.</p>`
    },
    {
      title: 'Le pronom « man »',
      html: `
  <p><strong>man</strong> = « on » (pronom impersonal). Il se conjugue toujours à la 3ᵉ personne du singulier :</p>
  <ul>
    <li><em>I Sverige dricker <strong>man</strong> mycket kaffe.</em> (En Suède, on boit beaucoup de café.)</li>
    <li><em><strong>Man</strong> firar lucia den 13 december.</em></li>
    <li><em>Hur säger <strong>man</strong> det på svenska?</em> (Comment dit-on cela en suédois ?)</li>
  </ul>
  <p>⚠️ Attention : <em>en man</em> = un homme (une personne masculine). Même orthographe, mais sens différent ! Le contexte tranchera toujours.</p>`
    },
  ],

  exercises: [
    {
      id: 'm11-1', type: 'qcm',
      prompt: 'Où place-t-on « också » (aussi) ?',
      options: [
        'Avant le verbe : Jag också är svensk.',
        'Après le verbe : Jag är också svensk.',
        'En première position : Också jag är svensk.',
        'Nulle part : Jag är svensk.',
      ],
      answer: 1,
      explain: 'också se place après le verbe : Jag är också svensk.',
      hint: 'Pensez à la position après le verbe.',
    },
    {
      id: 'm11-2', type: 'qcm',
      prompt: 'Votre ami dit : « Jag gillar inte jul. » Vous répondez : « Moi non plus. »',
      options: ['Jag också.', 'Jag inte heller.', 'Inte jag heller.', 'Också inte jag.'],
      answer: 2,
      explain: 'Face à une phrase NÉGATIVE, la réponse figée est : Inte jag heller.',
    },
    {
      id: 'm11-3', type: 'qcm',
      prompt: 'Votre ami dit : « Jag bor i Stockholm. » Vous répondez : « Moi aussi. »',
      options: ['Inte jag heller.', 'Jag också.', 'Jag inte också.', 'Också inte jag.'],
      answer: 1,
      explain: 'Face à une phrase AFFIRMATIVE, la réponse figée est : Jag också.',
    },
    {
      id: 'm11-4', type: 'qcm',
      prompt: 'Quel est le pluriel de « ett barn » ?',
      options: ['barnar', 'barn', 'barna', 'barne'],
      answer: 1,
      explain: 'ett barn → två barn : le pluriel est invariable. Le défini pluriel est barnen.',
    },
    {
      id: 'm11-5', type: 'qcm',
      prompt: 'Le pluriel de « en vän » est…',
      options: ['vänner', 'vänar', 'väner', 'vener'],
      answer: 0,
      explain: 'en vän → vänner : le pluriel change le vanne en ö.',
    },
    {
      id: 'm11-6', type: 'qcm',
      prompt: 'Que signifie « man » dans « Man firar lucia » ?',
      options: ['un homme (en particulier)', 'on (pronom impersonal)', 'mais (conjonction)', 'peut (verbe pouvoir)'],
      answer: 1,
      explain: 'man = « on » : un pronom impersonal, toujours suivi d’un verbe à la 3ᵉ personne du singulier.',
    },
    {
      id: 'm11-7', type: 'qcm',
      prompt: 'Quand est Suédoises nationaldag ?',
      options: ['den 6 januari', 'den 6 juni', 'den 13 december', 'den 24 december'],
      answer: 1,
      explain: 'Sveriges nationaldag firas den 6 juni.',
    },
    {
      id: 'm11-8', type: 'qcm',
      prompt: 'Complétez : I Sverige ___ man mycket kaffe.',
      options: ['dricker', 'drickit', 'dricka', 'dricks'],
      answer: 0,
      explain: 'man + verbe au présent (3ᵉ personne du singulier) : man dricker = on boit.',
    },
    {
      id: 'm11-9', type: 'match',
      prompt: 'Associez les fêtes à leur date ou période.',
      pairs: [
        ['lucia', '13 december'],
        ['nationaldag', '6 juni'],
        ['midsommar', 'en juni (la mi-été)'],
        ['jul', 'december (Noël)'],
        ['påsk', 'i våren (Pâques)'],
      ],
    },
    {
      id: 'm11-10', type: 'match',
      prompt: 'Associez les personnes.',
      pairs: [
        ['en sambo', 'un・e conjoint・e (on vit ensemble)'],
        ['en singel', 'célibataire'],
        ['en vän', 'ami(e)'],
        ['ett barn', 'un enfant'],
        ['en familj', 'une famille'],
      ],
    },
    {
      id: 'm11-11', type: 'match',
      prompt: 'Associez la culture suédoise.',
      pairs: [
        ['fika', 'la pause café et gâteau'],
        ['kanelbulle', 'le pain à la cannelle'],
        ['fredagsmys', 'le soirée cosy du vendredi'],
        ['mysigt', 'cosy, chaleureux'],
        ['lagom', 'juste ce qu’il faut'],
      ],
    },
    {
      id: 'm11-12', type: 'match',
      prompt: 'Associez les saisons et les boissons.',
      pairs: [
        ['sommar', 'été'],
        ['vinter', 'hiver'],
        ['snö', 'neige'],
        ['sol', 'soleil'],
        ['kaffe', 'café'],
        ['te', 'thé'],
      ],
    },
    {
      id: 'm11-13', type: 'fill',
      prompt: 'Complétez : Jag är ___ svensk.',
      word: 'också',
      bank: ['också', 'heller', 'inte', 'aldrig'],
      explain: 'också = aussi, après le verbe : Jag är också svensk.',
      hint: 'Ce mot signifie « aussi ».',
    },
    {
      id: 'm11-14', type: 'fill',
      prompt: 'Complétez : Inte jag ___.',
      word: 'heller',
      bank: ['heller', 'också', 'bara', 'vet'],
      explain: 'La réponse figée « moi non plus » : Inte jag heller.',
    },
    {
      id: 'm11-15', type: 'fill',
      prompt: 'Complétez : Vi har två ___. (des enfants)',
      word: 'barn',
      bank: ['barn', 'barnen', 'barns', 'barnar'],
      explain: 'ett barn → två barn : pluriel invariable. « barnen » = les enfants (forme définie).',
    },
    {
      id: 'm11-16', type: 'fill',
      prompt: 'Complétez : Hon har två ___. (des amis)',
      word: 'vänner',
      bank: ['vänner', 'vänar', 'väner', 'vener'],
      explain: 'en vän → vänner : pluriel avec ö.',
    },
    {
      id: 'm11-17', type: 'listen',
      prompt: 'Écoutez la phrase, puis choisissez sa traduction.',
      sentence: 'Jag dricker också kaffe.',
      options: [
        'Je bois du café aussi.',
        'Je ne bois pas de café.',
        'Je bois du thé aussi.',
        'Je veux du café.',
      ],
      answer: 0,
      explain: 'också = aussi, après le verbe dricker.',
    },
    {
      id: 'm11-18', type: 'listen',
      prompt: 'Écoutez la phrase, puis choisissez sa traduction.',
      sentence: 'Inte jag heller.',
      options: ['Moi aussi.', 'Moi non plus.', 'Je non plus.', 'Moi, oui.'],
      answer: 1,
      explain: 'Réponse figée à une phrase négative : Inte jag heller. = Moi non plus.',
    },
    {
      id: 'm11-19', type: 'listen',
      prompt: 'Écoutez la phrase, puis choisissez sa traduction.',
      sentence: 'I Sverige firar man lucia den 13 december.',
      options: [
        'En Suède, on fête Lucia le 13 décembre.',
        'En Suède, on fête la nationaldag le 6 juin.',
        'Au Danemark, on fête Lucia le 13 décembre.',
        'En Suède, Lucia fête Noël.',
      ],
      answer: 0,
      explain: 'firar = fête (celebrates) ; man = on ; den 13 december = le 13 décembre.',
    },
    {
      id: 'm11-20', type: 'listen',
      prompt: 'Écoutez la phrase, puis choisissez sa traduction.',
      sentence: 'Vi umgås ofta med våra vänner.',
      options: [
        'Nous habitons souvent avec nos amis.',
        'Nous nous fréquentons souvent avec nos amis.',
        'Nous jouons souvent aux cartes.',
        'Nous voyageons souvent en été.',
      ],
      answer: 1,
      explain: 'umgås med = fréquenter, voir qqn ; ofta = souvent.',
    },
    {
      id: 'm11-21', type: 'dictee',
      prompt: 'Dictée — écrivez la phrase en suédois.',
      text: 'Jag är också svensk.',
      explain: 'också se place après le verbe : Jag är också svensk.',
    },
    {
      id: 'm11-22', type: 'dictee',
      prompt: 'Dictée — écrivez la phrase en suédois.',
      text: 'Inte jag heller.',
      explain: 'Forme figée : inte + sujet + heller. « Inte jag heller. » = Moi non plus.',
    },
    {
      id: 'm11-23', type: 'dictee',
      prompt: 'Dictée — écrivez la phrase en suédois.',
      text: 'Vi tar en fika klockan tre.',
      explain: 'ta en fika = prendre le café ; klockan tre = à quinze heures.',
    },
    {
      id: 'm11-24', type: 'translate',
      fr: 'Moi aussi.',
      answer: 'Jag också.',
      accept: ['Jag också.'],
      explain: 'Réponse courte à une phrase affirmative : Jag också.',
    },
    {
      id: 'm11-25', type: 'translate',
      fr: 'Moi non plus.',
      answer: 'Inte jag heller.',
      accept: ['Inte jag heller.'],
      explain: 'Réponse courte à une phrase négative : Inte jag heller.',
    },
    {
      id: 'm11-26', type: 'translate',
      fr: 'Je bois aussi du thé.',
      answer: 'Jag dricker också te.',
      accept: ['Jag dricker också te.'],
      explain: 'Te = du thé ; också après le verbe.',
    },
    {
      id: 'm11-27', type: 'translate',
      fr: 'Elle a deux enfants.',
      answer: 'Hon har två barn.',
      accept: ['Hon har två barn.'],
      explain: 'Två barn : pluriel de « barn » invariable (pas de -ar).',
    },
    {
      id: 'm11-28', type: 'translate',
      fr: 'En Suède, on parle suédois.',
      answer: 'I Sverige talar man svenska.',
      accept: ['I Sverige snackar man svenska.', 'Man talar svenska i Sverige.'],
      explain: 'man + verbe à la 3ᵉ personne du singulier : man talar. Svenska (la langue) sans article.',
    },
  ]
};
