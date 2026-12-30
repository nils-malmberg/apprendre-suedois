/* ============================================================
   Module 9 — Transports & déplacements  [Rivstart Kapitel 9]
   ============================================================ */
window.Module09 = {
  id: '9',
  title: 'Transports & déplacements',
  intro: 'Se déplacer en ville et entre les villes : « Hur åker du till jobbet ? » (Comment vas-tu au travail ?). Ce module, c’est le vocabulaire des transports — buss, tåg, tunnelbana… — et les verbes du déplacement : <b>åka, gå, köra, cykla</b>. Attention aux pièges : « hem / hemma » (jamais « till hem » !) et « var / vart ».',

  vocab: [
    { sv: 'buss', fr: 'bus (en buss)' },
    { sv: 'tåg', fr: 'train (ett tåg)' },
    { sv: 'tunnelbana', fr: 'métro (en tunnelbana)' },
    { sv: 'spårvagn', fr: 'tramway (en spårvagn)' },
    { sv: 'bil', fr: 'voiture (en bil)' },
    { sv: 'cykel', fr: 'vélo (en cykel)' },
    { sv: 'båt', fr: 'bateau (en båt)' },
    { sv: 'flygplan', fr: 'avion (ett flygplan)' },
    { sv: 'station', fr: 'gare (en station)' },
    { sv: 'centralstation', fr: 'gare centrale' },
    { sv: 'hållplats', fr: 'arrêt de bus (en hållplats)' },
    { sv: 'flygplats', fr: 'aéroport (en flygplats)' },
    { sv: 'biljett', fr: 'billet (en biljett)' },
    { sv: 'biljettautomat', fr: 'distributeur de billets' },
    { sv: 'tidtabell', fr: 'horaires (en tidtabell)' },
    { sv: 'avgång', fr: 'départ (en avgång)' },
    { sv: 'ankomst', fr: 'arrivée (en ankomst)' },
    { sv: 'vänta', fr: 'attendre (väntar, väntade) — vänta på = attendre qqn/qch' },
    { sv: 'byta', fr: 'changer (un train, un bus)' },
    { sv: 'åka', fr: 'aller, voyager (åker, åkte, åkt)' },
    { sv: 'gå', fr: 'marcher, aller (går, gick, gått)' },
    { sv: 'köra', fr: 'conduire (kör, körde, kört)' },
    { sv: 'cykla', fr: 'aller à vélo (cyklar, cyklade)' },
    { sv: 'promenera', fr: 'se promener (promenerar)' },
    { sv: 'till fots', fr: 'à pied' },
    { sv: 'med buss', fr: 'en bus, par le bus' }
  ],

  grammar: [
    {
      title: 'åka, gå, köra, cykla : quatre verbes à ne pas confondre',
      html: `
<p>Le suédois distingue le moyen de transport <b>dès le verbe</b>. Quatre verbes de base :</p>
<table class="vocab-table">
  <thead><tr><th>Verbe</th><th>Sens</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>åka</b></td><td>aller, se déplacer (en véhicule)</td><td><i>Jag <b>åker</b> till jobbet med buss.</i> (Je vais au travail en bus.)</td></tr>
    <tr><td><b>gå</b></td><td>marcher, aller à pied</td><td><i>Jag <b>går</b> till skolan.</i> (Je vais à l'école à pied.)</td></tr>
    <tr><td><b>köra</b></td><td>conduire</td><td><i>Hon <b>kör</b> bil till Göteborg.</i> (Elle va en voiture à Göteborg.)</td></tr>
    <tr><td><b>cykla</b></td><td>aller à vélo</td><td><i>Vi <b>cyklar</b> till centrum.</i> (Nous allons au centre-ville à vélo.)</td></tr>
  </tbody>
</table>
<p>« Åka » est le verbe générique des déplacements : <i>åka till stationen, åka hem, åka med tåget.</i> « Gå » c’est toujours <b>à pied</b> : on ne dit pas « jag går till jobbet med buss » !</p>
<p>Autre verbe utile : <b>ta</b> (prendre) — <i>Jag <b>tar</b> bussen klockan sju.</i> (Je prends le bus à sept heures.)</p>`
    },
    {
      title: 'Les transports : med buss, till fots, ta bussen',
      html: `
<p>Pour exprimer le moyen de transport, trois structures :</p>
<ul>
  <li><b>med + transport</b> (sans article) : <i>Jag åker <b>med buss</b>.</i> / <i>Jag åker <b>med tåget</b>.</i> (les deux se disent !)</li>
  <li><b>transport seul</b> après « åka » : <i>Jag <b>åker buss</b> till skolan.</i> (langage courant)</li>
  <li><b>till fots</b> (à pied) : <i>Jag går till city <b>till fots</b>.</i> (Je vais au centre-ville à pied.)</li>
</ul>
<p>Pour la direction, on utilise <b>till</b> + lieu : <i>åka <b>till</b> stationen, gå <b>till</b> hållplatsen, åka <b>till</b> flygplatsen.</i> Et pour l’origine, <b>från</b> (de) : <i>Tåget kommer <b>från</b> Malmö.</i> (Le train vient de Malmö.)</p>
<p>Astuce : « tåget » = le train (forme définie). On peut dire indifféremment « jag åker tåg » ou « jag åker med tåget ».</p>`
    },    {
      title: 'Hem, hemma, hemifrån : le piège classique',
      html: `
<p>« Maison / chez-soi » s'exprime avec <b>hem</b> (direction) et <b>hemma</b> (position). Règle d'or : <b>jamais de préposition avant « hem »</b> — on ne dit JAMAIS « till hem » !</p>
<table class="vocab-table">
  <thead><tr><th>Mot</th><th>Sens</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>hem</b></td><td>chez moi / à la maison (direction)</td><td><i>Jag åker <b>hem</b> klockan fem.</i> (Je rentre chez moi à cinq heures.)</td></tr>
    <tr><td><b>hemma</b></td><td>chez moi / à la maison (position)</td><td><i>Jag är <b>hemma</b> nu.</i> (Je suis chez moi maintenant.)</td></tr>
    <tr><td><b>hemifrån</b></td><td>depuis chez moi</td><td><i>Jag ringde <b>hemifrån</b>.</i> (J'ai téléphoné depuis chez moi.)</td></tr>
  </tbody>
</table>
<p>Les verbes courants : <b>åka hem</b> (rentrer), <b>gå hem</b> (rentrer à pied), <b>komma hem</b> (arriver chez soi), <b>vara hemma</b> (être chez soi), <b>stanna hemma</b> (rester chez soi).</p>
<p>Exemples : <i>Vi åker <b>hem</b> med båt.</i> (Nous rentrons en bateau.) / <i>hon är inte <b>hemma</b> nu.</i> (Elle n'est pas chez elle maintenant.) / <i>Jag jobbar <b>hemifrån</b> i dag.</i> (Je travaille depuis chez moi aujourd'hui.)</p>`
    },
    {
      title: 'Var (position) ou vart (direction) ?',
      html: `
<p>Deux mots qui ressemblent mais ne demandent pas la même chose :</p>
<ul>
  <li><b>Var</b> = où (position, on ne bouge pas) : <i><b>Var</b> är tunnelbanan?</i> (Où est le métro ?) / <i><b>Var</b> bor du?</i> (Où habites-tu ?)</li>
  <li><b>Vart</b> = où… ? (direction, on se déplace) : <i><b>Vart</b> åker du?</i> (Où vas-tu ?) / <i><b>Vart</b> går tåget?</i> (Où va le train ?)</li>
</ul>
<p>Moyen mnémotechnique : « var » contient « là où l'on <b>est</b> » ; « var<b>t</b> » contient le <b>t</b> de « <b>t</b>oujours bouger »… ou simplement : la question bouge → « vart ».</p>
<p>Les questions de trajet les plus utiles : <b>Hur åker du till jobbet?</b> (Comment vas-tu au travail ?) — réponse : <i>Med buss / Jag cyklar / Jag går.</i> Et <b>Var händer det?</b> n'est pas suédois courant : dites plutôt <i><b>Var</b> är hållplatsen?</i> (Où est l'arrêt ?) ou <i><b>Vart</b> går bussen?</i> (Où va le bus ?)</p>`
    },
    {
      title: 'L\'heure et les transports',
      html: `
<p>Pour dire à quelle heure on part ou on arrive, on utilise <b>klockan</b> + l'heure :</p>
<ul>
  <li><i>Jag åker till jobbet <b>klockan sju</b>.</i> (Je vais au travail à sept heures.)</li>
  <li><i>Bussen går <b>klockan halv åtta</b>.</i> (Le bus part à sept heures et demie.)</li>
  <li><i>Tåget anländer <b>klockan kvart i nio</b>.</i> (Le train arrive à huit heures et quart.)</li>
</ul>
<p>Rappel : « halv X » = 30 minutes avant X (halv åtta = 7h30) ; « kvart i X » = 15 minutes avant X (kvart i nio = 8h45) ; « i X » = X heures et quart (i nio = 9h15).</p>
<p>Questions utiles : <b>Var går bussen?</b> (Où va le bus ?) / <b>När går tåget?</b> (Quand part le train ?) / <b>Hur länge går tåget?</b> (Combien de temps dure le train ?)</p>`
    },
    {
      title: 'En ville : station, gata, centrum…',
      html: `
<p>Le vocabulaire de la ville pour se orienter :</p>
<table class="vocab-table">
  <thead><tr><th>Mot</th><th>Français</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>stationen</b></td><td>la gare</td><td><i>Var är centralstationen?</i> (Où est la gare centrale ?)</td></tr>
    <tr><td><b>gatan</b></td><td>la rue</td><td><i>Bussen går på <b>gatan</b>.</i> (Le bus passe dans la rue.)</td></tr>
    <tr><td><b>centrum / city</b></td><td>le centre-ville</td><td><i>Jag ska till <b>centrum</b>.</i> (Je vais au centre-ville.)</td></tr>
    <tr><td><b>hållplatsen</b></td><td>l'arrêt de bus</td><td><i>Bussen stannar vid <b>hållplatsen</b>.</i> (Le bus s'arrête à l'arrêt.)</td></tr>
    <tr><td><b>spår</b></td><td>la voie (d'un train)</td><td><i>Tåget till Stockholm går från <b>spår 5</b>.</i> (Le train vers Stockholm part de la voie 5.)</td></tr>
  </tbody>
</table>
<p>Pour demander son chemin : <i><b>Ursäkta</b>, var är tunnelbanan?</i> (Excusez-moi, où est le métro ?) / <i>Är det <b>långt</b> härifrån?</i> (Est-ce loin d'ici ?) / <i><b>Till vänster</b>, sen <b>rakt fram</b>.</i> (À gauche, puis tout droit.)</p>
<p>Pour les billets : <i>Var köper jag en <b>biljett</b>?</i> (Où est-ce que j'achète un billet ?) / <i><b>Biljettautomaten</b> tar bara kort.</i> (Le distributeur ne prend que la carte.)</p>`
    }
  ],
  exercises: [
    {
      id: 'm09-1', type: 'qcm',
      prompt: 'Comment dit-on « Je vais à l\'école à vélo » ?',
      options: ['Jag går till skolan med cykel.', 'Jag cyklar till skolan.', 'Jag åker cyklar till skolan.', 'Jag kör cykel till skolan.'],
      answer: 1,
      explain: '« cykla » = aller à vélo (verbe autonome, sans préposition) : « Jag cyklar till skolan ». Avec « gå », on ne dirait jamais « med cykel ».'
    },
    {
      id: 'm09-2', type: 'qcm',
      prompt: 'Complète : « Jag ___ till jobbet med tåget. »',
      options: ['går', 'kör', 'åker', 'cyklar'],
      answer: 2,
      explain: '« åka » = le verbe générique des déplacements en véhicule : « Jag åker till jobbet med tåget » (je vais au travail en train).'
    },
    {
      id: 'm09-3', type: 'qcm',
      prompt: 'Comment dit-on « à pied » ?',
      options: ['till fots', 'till fot', 'på fots', 'med fot'],
      answer: 0,
      explain: '« till fots » est une expression figée (le -s fait partie de l\'expression) : « Jag går till city till fots » (je vais au centre-ville à pied).'
    },
    {
      id: 'm09-4', type: 'qcm',
      prompt: 'Comment dit-on « Je rentre chez moi » ?',
      options: ['Jag åker till hem.', 'Jag går hemma.', 'Jag är hem.', 'Jag åker hem.'],
      answer: 3,
      explain: '« åka hem » — JAMAIS de préposition avant « hem » ! « hemma » (avec -ma) marque la position : « Jag är hemma » (je suis chez moi).'
    },
    {
      id: 'm09-5', type: 'qcm',
      prompt: 'Quel mot signifie « où… ? » (position, sans déplacement) ?',
      options: ['Vart', 'Hur', 'Var', 'När'],
      answer: 2,
      explain: '« Var » = où (position) : « Var är tunnelbanan ? » (Où est le métro ?). « Vart » = où… ? (direction) : « Vart åker du ? »'
    },
    {
      id: 'm09-6', type: 'qcm',
      prompt: 'Complète la question (direction) : « ___ åker du imorgon? »',
      options: ['När', 'Var', 'Vart', 'Vems'],
      answer: 2,
      explain: 'Direction → « vart » : « Vart åker du imorgon ? » (Où vas-tu demain ?). Position → « var » : « Var bor du ? » (Où habites-tu ?).'
    },
    {
      id: 'm09-7', type: 'qcm',
      prompt: 'Quel mot signifie « le départ » (d\'un train) ?',
      options: ['avgång', 'ankomst', 'spår', 'biljett'],
      answer: 0,
      explain: '« avgång » = départ, « ankomst » = arrivée. « spår » = la voie, « biljett » = le billet.'
    },
    {
      id: 'm09-8', type: 'qcm',
      prompt: 'Complète : « Jag väntar ___ bussen. »',
      options: ['till', 'för', 'på', 'med'],
      answer: 2,
      explain: '« vänta på » = attendre quelqu\'un/quelque chose : « Jag väntar på bussen » (j\'attends le bus). Préposition figée !'
    },
    {
      id: 'm09-9', type: 'match',
      prompt: 'Relie chaque transport à son équivalent français.',
      pairs: [
        ['buss', 'bus'],
        ['tåg', 'train'],
        ['tunnelbana', 'métro'],
        ['spårvagn', 'tramway'],
        ['flygplan', 'avion'],
        ['båt', 'bateau']
      ]
    },
    {
      id: 'm09-10', type: 'match',
      prompt: 'Relie chaque verbe de déplacement à son sens.',
      pairs: [
        ['åka', 'aller, voyager'],
        ['gå', 'marcher, aller à pied'],
        ['köra', 'conduire'],
        ['cykla', 'aller à vélo'],
        ['promenera', 'se promener'],
        ['vänta', 'attendre']
      ]
    },
    {
      id: 'm09-11', type: 'match',
      prompt: 'Relie chaque lieu de transport à son équivalent français.',
      pairs: [
        ['station', 'gare'],
        ['hållplats', 'arrêt de bus'],
        ['flygplats', 'aéroport'],
        ['biljettautomat', 'distributeur de billets'],
        ['tidtabell', 'horaires'],
        ['avgång', 'départ']
      ]
    },
    {
      id: 'm09-12', type: 'match',
      prompt: 'Relie chaque expression à sa traduction.',
      pairs: [
        ['åka hem', 'rentrer chez moi'],
        ['komma hem', 'arriver chez moi'],
        ['vara hemma', 'être chez moi'],
        ['hemifrån', 'depuis chez moi'],
        ['till fots', 'à pied'],
        ['med tåget', 'en train']
      ]
    },
    {
      id: 'm09-13', type: 'fill',
      prompt: 'Complète : « Vi åker ___ tåget till Göteborg. »',
      word: 'med',
      bank: ['med', 'av', 'på', 'till'],
      explain: '« åka med tåget » (aller en train). On peut aussi dire « vi åker tåg » sans préposition — les deux se disent.'
    },
    {
      id: 'm09-14', type: 'fill',
      prompt: 'Complète : « Jag åker ___ nu, hej då ! »',
      word: 'hem',
      bank: ['hem', 'hemma', 'hemifrån', 'dit'],
      explain: '« åka hem » (rentrer) — direction, sans préposition ni -ma. « hemma » serait la position : « Jag är hemma » (je suis chez moi).'
    },
    {
      id: 'm09-15', type: 'fill',
      prompt: 'Complète : « ___ är tunnelbanan? » (position)',
      word: 'Var',
      bank: ['Var', 'Vart', 'Hur', 'Varför'],
      explain: '« Var » = où (position) : « Var är tunnelbanan ? » (Où est le métro ?). « Vart » demande une direction : « Vart åker du ? »'
    },
    {
      id: 'm09-16', type: 'fill',
      prompt: 'Complète : « Tåget kommer ___ Malmö. » (origine)',
      word: 'från',
      bank: ['från', 'till', 'med', 'av'],
      explain: '« från » = de (origine) : « Tåget kommer från Malmö » (le train vient de Malmö). Pour la destination, c\'est « till » : « tåget till Stockholm ».'
    },
    {
      id: 'm09-17', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Jag cyklar till skolan varje dag.',
      options: [
        'Jag cyklar till skolan varje dag.',
        'Jag går till skolan varje dag.',
        'Jag cyklar till jobbet varje dag.',
        'Jag åker till skolan varje dag.'
      ],
      answer: 0,
      explain: '« Jag cyklar till skolan varje dag » (je vais à l\'école à vélo tous les jours). « cykla » = aller à vélo, « varje dag » = tous les jours.'
    },
    {
      id: 'm09-18', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Tåget till Stockholm avgår klockan sju.',
      options: [
        'Tåget till Göteborg avgår klockan sju.',
        'Tåget till Stockholm avgår klockan sex.',
        'Tåget till Stockholm avgår klockan sju.',
        'Tåget till Stockholm anländer klockan sju.'
      ],
      answer: 2,
      explain: '« Tåget till Stockholm avgår klockan sju » (le train vers Stockholm part à sept heures). « avgår » = part (départ), « anländer » = arrive.'
    },
    {
      id: 'm09-19', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Vi väntar på bussen vid hållplatsen.',
      options: [
        'Vi väntar på tåget vid hållplatsen.',
        'Vi väntar på bussen vid hållplatsen.',
        'Vi väntar på bussen vid stationen.',
        'Vi går på bussen vid hållplatsen.'
      ],
      answer: 1,
      explain: '« Vi väntar på bussen vid hållplatsen » (nous attendons le bus à l\'arrêt). « vänta på » = attendre, « vid » = à/auprès de.'
    },
    {
      id: 'm09-20', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Bussen stannar vid centralstationen.',
      options: [
        'Bussen stannar vid hållplatsen.',
        'Bussen stannar vid flygplatsen.',
        'Bussen stannar vid stationen.',
        'Bussen stannar vid centralstationen.'
      ],
      answer: 3,
      explain: '« Bussen stannar vid centralstationen » (le bus s\'arrête à la gare centrale). « stanna vid » = s\'arrêter à.'
    },
    {
      id: 'm09-21', type: 'dictee',
      prompt: 'Écoute et écris le mot : « tunnelbana » (10 lettres).',
      text: 'tunnelbana',
      explain: 'T-U-N-N-E-L-B-A-N-A — « tunnelbana » (métro). Mot composé : tunnel + bana. Deux N dans « tunnel », un seul B.'
    },
    {
      id: 'm09-22', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Jag åker buss till skolan. » (5 mots)',
      text: 'Jag åker buss till skolan.',
      accept: ['Jag oker buss till skolan.'],
      explain: '« Jag åker buss till skolan » (je vais à l\'école en bus). « åker buss » = en bus (sans « med »), « till skolan » = à l\'école.'
    },
    {
      id: 'm09-23', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Tåget avgår klockan sju. » (4 mots)',
      text: 'Tåget avgår klockan sju.',
      accept: ['Taget agnar klockan sju.'],
      explain: '« Tåget avgår klockan sju » (le train part à sept heures). « klockan sju » = à sept heures (heure pile avec « klockan »).'
    },
    {
      id: 'm09-24', type: 'translate',
      fr: 'Comment vas-tu à l\'école ?',
      answer: 'Hur åker du till skolan?',
      accept: ['Hur åker du till skolan', 'Hur kommer du till skolan?'],
      speakText: 'Hur åker du till skolan?',
      explain: '« Hur » = comment. « åka till skolan » = aller à l\'école. Réponse possible : « Med buss » ou « Jag cyklar ».'
    },
    {
      id: 'm09-25', type: 'translate',
      fr: 'Je rentre chez moi à pied.',
      answer: 'Jag går hem till fots.',
      accept: ['Jag går hem till fots'],
      speakText: 'Jag går hem till fots.',
      explain: '« gå hem » = rentrer (à pied) + « till fots » (à pied). Jamais « till hem » : « hem » se passe toujours sans préposition.'
    },
    {
      id: 'm09-26', type: 'translate',
      fr: 'Le train part à huit heures.',
      answer: 'Tåget avgår klockan åtta.',
      accept: ['Tåget avgår klockan åtta', 'Tåget går klockan åtta.'],
      speakText: 'Tåget avgår klockan åtta.',
      explain: '« avgå » = partir (un train) : « Tåget avgår klockan åtta ». À l\'oral, « Tåget går klockan åtta » se dit aussi.'
    },
    {
      id: 'm09-27', type: 'translate',
      fr: 'Nous attendons le bus.',
      answer: 'Vi väntar på bussen.',
      accept: ['Vi väntar på bussen'],
      speakText: 'Vi väntar på bussen.',
      explain: '« vänta på » = attendre (préposition figée « på ») : « Vi väntar på bussen ». « bussen » = le bus (forme définie).'
    }
  ]
};
