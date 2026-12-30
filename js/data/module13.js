/* ============================================================
   Module 13 — Hemma, ute & resor  [A1/A2]
   ============================================================ */
window.Module13 = {
  id: '13',
  title: 'Hemma, ute & resor',
  intro: 'Où l’on est, où l’on va : position et mouvement. « Var » (où ?) contre « vart » (où où ?), « hemma » (à la maison) contre « hem » (vers la maison), « hit » (ici) contre « dit » (là-bas), « ute » (dehors) contre « ut » (vers dehors). Et puis la campagne, le camping, la tente… de quoi partir en week-end !',

  vocab: [
    { sv: 'hem', fr: 'chez soi, à la maison (vers)' },
    { sv: 'hemma', fr: 'à la maison, chez soi (position)' },
    { sv: 'hemifrån', fr: 'de la maison, de chez soi' },
    { sv: 'hit', fr: 'ici, vers ici' },
    { sv: 'dit', fr: 'là-bas, vers là' },
    { sv: 'var', fr: 'où (position)' },
    { sv: 'vart', fr: 'où (direction)' },
    { sv: 'ute', fr: 'dehors (position)' },
    { sv: 'ut', fr: 'dehors (vers dehors)' },
    { sv: 'in', fr: 'dedans (vers dedans)' },
    { sv: 'inne', fr: 'dedans (position)' },
    { sv: 'upp', fr: 'en haut, vers le haut' },
    { sv: 'ner', fr: 'en bas, vers le bas' },
    { sv: 'fram', fr: 'en avant' },
    { sv: 'tillbaka', fr: 'retour, de retour' },
    { sv: 'en stuga', fr: 'une cabane, une maison de campagne' },
    { sv: 'ett tält', fr: 'une tente' },
    { sv: 'en camping', fr: 'un camping' },
    { sv: 'att vandra', fr: 'se promener, marcher (en nature)' },
    { sv: 'att promenera', fr: 'se promener, marcher' },
    { sv: 'att cykla', fr: 'faire du vélo, cycliser' },
    { sv: 'att sova', fr: 'dormir' },
    { sv: 'att sova över', fr: 'dormir sur place (chez quelqu’un)' },
    { sv: 'en semester', fr: 'des vacances' },
    { sv: 'att åka', fr: 'aller (en véhicule), voyager' }
  ],

  grammar: [
    {
      title: '« Var » (où ?) contre « vart » (où où ?)',
      html: `
<p>En suédois, il ne suffit pas de connaître le mot pour « où » : il faut savoir si on parle d’une <b>position</b> (on est quelque part) ou d’un <b>mouvement vers</b> un endroit (on y va).</p>
<table class="vocab-table">
  <thead><tr><th>Mot</th><th>Sens</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>var</b></td><td>où (position)</td><td><i>Var är du?</i> — Où es-tu ?</td></tr>
    <tr><td><b>vart</b></td><td>où (direction)</td><td><i>Vart går du?</i> — Où vas-tu ?</td></tr>
    <tr><td><b>var</b></td><td>où (position, passé)</td><td><i>Var bodde du?</i> — Où habitais-tu ?</td></tr>
    <tr><td><b>vart</b></td><td>où (direction, passé)</td><td><i>Vart åkte ni?</i> — Où êtes-vous allés ?</td></tr>
  </tbody>
</table>
<p>Astuce : si la phrase contient un verbe de mouvement (<i>gå, åka, åka, kommer, cyklar</i>…), c’est souvent <b>vart</b>. Si elle décrit un lieu (<i>är, bor, finns, sitter</i>…), c’est <b>var</b>.</p>`
    },
    {
      title: '« Hemma » (position) contre « hem » (direction)',
      html: `
<p><b>Hemma</b> = à la maison, chez soi (on y est). <b>Hem</b> = vers la maison, à la maison (on y va). Les deux se traduisent souvent par « maison » en français, mais le suédois les sépare strictement.</p>
<ul>
  <li><i>Jag är <b>hemma</b>.</i> — Je suis à la maison. (position)</li>
  <li><i>Jag går <b>hem</b>.</i> — Je rentre à la maison. (mouvement)</li>
  <li><i>Vi åker <b>hem</b> i morgon.</i> — Nous partons à la maison demain.</li>
  <li><i>Hon kommer <b>hem</b> klockan fem.</i> — Elle rentre à la maison à cinq heures.</li>
</ul>
<p>Attention : <b>hem</b> se place <b>sans préposition</b>. On dit <i>åka hem, gå hem, komma hem</i> — jamais « till hem » ! Pour dire « de la maison », on utilise <b>hemifrån</b> : <i>Jag ringer hemifrån</i> (Je téléphone de la maison).</p>`
    },
    {
      title: '« Hit » (ici) contre « dit » (là-bas)',
      html: `
<p><b>Hit</b> = vers ici, ici (où le locuteur se trouve). <b>Dit</b> = vers là-bas (là où on n’est pas). Ce sont des adverbes de direction, comme « hem ».</p>
<table class="vocab-table">
  <thead><tr><th>Mot</th><th>Sens</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>hit</b></td><td>ici (vers ici)</td><td><i>Kom hit!</i> — Viens ici !</td></tr>
    <tr><td><b>dit</b></td><td>là-bas (vers là)</td><td><i>Gå dit!</i> — Va là-bas !</td></tr>
    <tr><td><b>hit</b></td><td>ici (avec verbe)</td><td><i>Ta med dig jackan hit.</i> — Prends la veste ici.</td></tr>
    <tr><td><b>dit</b></td><td>là-bas (avec verbe)</td><td><i>Vi åker dit i sommar.</i> — Nous y allons cet été.</td></tr>
  </tbody>
</table>
<p><b>Hit</b> et <b>dit</b> remplacent souvent « till + lieu » : <i>Kom hit!</i> (= Kom till mig !). Avec <b>hem</b>, on dit simplement <i>hem</i> : <i>Åk hem!</i> (Rentre !).</p>`
    },
    {
      title: '« Ute » (dehors) contre « ut » — « inne » contre « in »',
      html: `
<p>Même logique que hemma/hem : <b>ute</b> et <b>inne</b> décrivent une position, <b>ut</b> et <b>in</b> un mouvement.</p>
<table class="vocab-table">
  <thead><tr><th>Position</th><th>Direction</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>ute</b> (dehors)</td><td><b>ut</b> (vers dehors)</td><td><i>Barnen leker <b>ute</b>.</i> — Les enfants jouent dehors.</td></tr>
    <tr><td><b>inne</b> (dedans)</td><td><b>in</b> (vers dedans)</td><td><i>Det är kallt. Gå <b>in</b>!</i> — Il fait froid. Entre !</td></tr>
  </tbody>
</table>
<ul>
  <li><i>Vi är <b>ute</b> i trädgården.</i> — Nous sommes dehors dans le jardin.</li>
  <li><i>Hon går <b>ut</b> och kontrollerar båten.</i> — Elle sort et vérifie le bateau.</li>
  <li><i>Vi sitter <b>inne</b> och spelar kort.</i> — Nous sommes assis dedans et jouons aux cartes.</li>
  <li><i>Regnet börjar. Kom <b>in</b>!</i> — Il se met à pleuvoir. Entre !</li>
</ul>
<p>On trouve aussi <b>upp</b> (en haut) et <b>ner</b> (en bas) : <i>Gå upp!</i> (Monte !), <i>Hoppa ner!</i> (Descends !).</p>`
    },
    {
      title: 'Prépositions et direction',
      html: `
<p>Pour compléter le tableau, quelques prépositions de mouvement très utiles :</p>
<ul>
  <li><b>in i</b> (entrer dans) : <i>Hon går <b>in i</b> stugan.</i> — Elle entre dans la cabane.</li>
  <li><b>ut ur</b> (sortir de) : <i>Vi går <b>ut ur</b> bilen.</i> — Nous sortons de la voiture.</li>
  <li><b>till</b> (vers, à) : <i>Vi åker <b>till</b> stan.</i> — Nous allons en ville.</li>
  <li><b>från</b> (de, depuis) : <i>Vi kommer <b>från</b> camping.</i> — Nous venons du camping.</li>
  <li><b>på</b> (sur, à) : <i>Barnen leker <b>på</b> campingen.</i> — Les enfants jouent au camping.</li>
</ul>
<p>Avec <b>hem</b>, <b>hit</b> et <b>dit</b>, pas de préposition : <i>hem, hit, dit</i> suffisent. C’est l’erreur classique des francophones : « till hem » ❌ → <b>hem</b> ✔.</p>`
    },
    {
      title: 'L’impératif : donner des ordres et des conseils',
      html: `
<p>Pour dire « viens ! », « sors ! », « dors ! », on utilise l’<b>impératif</b>. En général, c’est la forme de l’infinitif, mais les verbes courts ont une forme spéciale en -r ou sans suffixe.</p>
<table class="vocab-table">
  <thead><tr><th>Infinitif</th><th>Impératif</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>att komma</td><td><b>Kom</b> hit!</td><td>Viens ici !</td></tr>
    <tr><td>att gå</td><td><b>Gå</b> ut!</td><td>Sors !</td></tr>
    <tr><td>att sova</td><td><b>Sov</b> gott!</td><td>Dors bien !</td></tr>
    <tr><td>att vara</td><td><b>Var</b> snäll!</td><td>Sois gentil !</td></tr>
    <tr><td>att ha</td><td><b>Ha</b> tur!</td><td>Bonne chance !</td></tr>
    <tr><td>att sitta</td><td><b>Sitt</b> här!</td><td>Assieds-toi ici !</td></tr>
    <tr><td>att ta</td><td><b>Ta</b> med dig jackan!</td><td>Prends ta veste !</td></tr>
  </tbody>
</table>
<p>À l’impératif, on n’ajoute pas de pronom sujet : on dit <b>Kom hit!</b> (et non « du kom hit ») et <b>Sitt här!</b> On l’utilise pour les invitations, les ordres et les conseils.</p>`
    }
  ],

  exercises: [
    {
      id: 'm13-1', type: 'qcm',
      prompt: 'Var ___ du? – Jag går till affären.',
      options: ['går', 'är', 'bor', 'lever'],
      answer: 0,
      speakText: 'Vart går du?',
      explain: '« Vart » = direction (où l’on va). Le verbe de mouvement « går » convient.'
    },
    {
      id: 'm13-2', type: 'qcm',
      prompt: '___ är du? – Jag är hemma.',
      options: ['Var', 'Vart', 'Hit', 'Dit'],
      answer: 0,
      speakText: 'Var är du?',
      explain: '« Var » = position (où l’on est). « Vart » serait une question de direction.'
    },
    {
      id: 'm13-3', type: 'qcm',
      prompt: 'Kom ___! Jag vill visa dig trädgården.',
      options: ['hit', 'dit', 'hem', 'ut'],
      answer: 0,
      speakText: 'Kom hit!',
      explain: '« Hit » = vers ici. « Dit » serait vers là-bas.'
    },
    {
      id: 'm13-4', type: 'qcm',
      prompt: 'Barnen leker ___ i trädgården.',
      options: ['ute', 'ut', 'hit', 'dit'],
      answer: 0,
      speakText: 'Barnen leker ute i trädgården.',
      explain: '« Ute » = dehors (position). « Ut » serait un mouvement vers dehors.'
    },
    {
      id: 'm13-5', type: 'qcm',
      prompt: 'Nu åker vi ___. Vi är lediga!',
      options: ['hem', 'hemma', 'hemifrån', 'till hem'],
      answer: 0,
      speakText: 'Nu åker vi hem.',
      explain: '« Åka hem » = partir à la maison. « Hem » sans préposition — jamais « till hem » !'
    },
    {
      id: 'm13-6', type: 'qcm',
      prompt: 'Det är kallt. Gå ___ och sätt dig vid spisen.',
      options: ['in', 'ute', 'ut', 'hemma'],
      answer: 0,
      speakText: 'Gå in och sätt dig vid spisen.',
      explain: '« Gå in » = entrer (mouvement vers dedans). « Inne » serait la position.'
    },
    {
      id: 'm13-7', type: 'qcm',
      prompt: 'Han går ___ i huset för att hitta köket.',
      options: ['in i', 'ut ur', 'till', 'från'],
      answer: 0,
      speakText: 'Han går in i huset.',
      explain: '« In i » = entrer dans. « Ut ur » serait sortir de.'
    },
    {
      id: 'm13-8', type: 'qcm',
      prompt: 'Complétez : „___ ut och lek! Det regnar inte.“ (impératif de « leka »)',
      options: ['Lek', 'Leker', 'Att leka', 'Lekte'],
      answer: 0,
      speakText: 'Lek ut och lek!',
      explain: 'Impératif = base du verbe : « Lek! » (Joue !). Pas de conjugaison à l’impératif.'
    },
    {
      id: 'm13-9', type: 'match',
      prompt: 'Associe chaque mot à sa traduction.',
      pairs: [
        ['hem', 'chez soi (vers)'],
        ['hemma', 'à la maison'],
        ['hit', 'ici (vers ici)'],
        ['dit', 'là-bas (vers là)'],
        ['ute', 'dehors'],
        ['ut', 'vers dehors']
      ]
    },
    {
      id: 'm13-10', type: 'match',
      prompt: 'Associe chaque verbe à sa traduction.',
      pairs: [
        ['att vandra', 'se promener (en nature)'],
        ['att promenera', 'se promener'],
        ['att cykla', 'faire du vélo'],
        ['att sova', 'dormir'],
        ['att åka', 'aller (en véhicule)'],
        ['att komma', 'venir, arriver']
      ]
    },
    {
      id: 'm13-11', type: 'match',
      prompt: 'Associe chaque adverbe à sa traduction.',
      pairs: [
        ['upp', 'en haut'],
        ['ner', 'en bas'],
        ['fram', 'en avant'],
        ['tillbaka', 'retour'],
        ['in', 'vers dedans'],
        ['inne', 'dedans (position)']
      ]
    },
    {
      id: 'm13-12', type: 'match',
      prompt: 'Associe chaque mot de camping à sa traduction.',
      pairs: [
        ['en stuga', 'une cabane'],
        ['ett tält', 'une tente'],
        ['en camping', 'un camping'],
        ['en semester', 'des vacances'],
        ['att sova över', 'dormir sur place'],
        ['hemifrån', 'de la maison']
      ]
    },
    {
      id: 'm13-13', type: 'fill',
      prompt: 'Jag är ___ (chez moi) i helgen.',
      word: 'hemma',
      bank: ['hemma', 'hem', 'hit', 'dit'],
      explain: '« Hemma » = position (on est à la maison). « Hem » serait un mouvement vers la maison.'
    },
    {
      id: 'm13-14', type: 'fill',
      prompt: 'Vi åker ___ (à la maison) med tåget.',
      word: 'hem',
      bank: ['hem', 'hemma', 'hemifrån', 'till hem'],
      explain: '« Åka hem » : « hem » sans préposition. « Till hem » est toujours incorrect.'
    },
    {
      id: 'm13-15', type: 'fill',
      prompt: '___ är du? – Jag är på biblioteket.',
      word: 'Var',
      bank: ['Var', 'Vart', 'Hit', 'Dit'],
      explain: '« Var » = où (position). La réponse décrit un lieu, pas un mouvement.'
    },
    {
      id: 'm13-16', type: 'fill',
      prompt: 'Det är varmt ute. Gå ___!',
      word: 'in',
      bank: ['in', 'ute', 'ut', 'hemma'],
      explain: '« Gå in » = entrer (mouvement vers dedans). On entre parce qu’il fait chaud dehors.'
    },
    {
      id: 'm13-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag är hemma i helgen.',
      options: ['Je suis à la maison ce week-end.', 'Je vais à la maison.', 'Je sors ce week-end.', 'Je rentre de la maison.'],
      answer: 0,
      explain: '« Är hemma » = position (on est à la maison), pas un mouvement.'
    },
    {
      id: 'm13-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Vi åker hem med bilen.',
      options: ['Nous partons à la maison en voiture.', 'Nous sommes à la maison en voiture.', 'Nous venons de la maison.', 'Nous sortons en voiture.'],
      answer: 0,
      explain: '« Åker hem » = mouvement vers la maison (on n’est pas encore chez soi).'
    },
    {
      id: 'm13-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Kom hit! Jag vill visa dig trädgården.',
      options: ['Viens ici ! Je veux te montrer le jardin.', 'Va là-bas ! Je veux te montrer le jardin.', 'Sors ! Je veux te montrer le jardin.', 'Rentre ! Je veux te montrer le jardin.'],
      answer: 0,
      explain: '« Kom hit » = viens ici. « Dit » serait « va là-bas ».'
    },
    {
      id: 'm13-20', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'De sover i tältet bredvid sjön.',
      options: ['Ils dorment dans la tente à côté du lac.', 'Ils dorment dans la cabane à côté du lac.', 'Ils vont au camping à côté du lac.', 'Ils sortent de la tente à côté du lac.'],
      answer: 0,
      explain: '« Sover » = dorment (position, pas un mouvement). « Tältet » = la tente.'
    },
    {
      id: 'm13-21', type: 'dictee',
      prompt: 'Écoute et écris le mot : « hemifrån » (8 lettres).',
      text: 'hemifrån',
      explain: 'H-E-M-I-F-R-Å-N : « hemifrån » (de la maison).'
    },
    {
      id: 'm13-22', type: 'dictee',
      prompt: 'Écoute et écris le mot : « tillbaka » (8 lettres).',
      text: 'tillbaka',
      explain: 'T-I-L-L-B-A-K-A : « tillbaka » (retour).'
    },
    {
      id: 'm13-23', type: 'dictee',
      prompt: 'Écoute et écris la phrase complète.',
      text: 'Vi promenerar i skogen.',
      explain: '« Vi promenerar i skogen. » (Nous nous promenons dans la forêt.)'
    },
    {
      id: 'm13-24', type: 'translate',
      fr: 'Je suis à la maison.',
      answer: 'Jag är hemma.',
      accept: ['Jag är hemma.'],
      speakText: 'Jag är hemma.',
      explain: '« Är hemma » = position. « Är hem » n’existe pas.'
    },
    {
      id: 'm13-25', type: 'translate',
      fr: 'Nous rentrons à la maison.',
      answer: 'Vi åker hem.',
      accept: ['Vi åker hem.', 'Vi går hem.'],
      speakText: 'Vi åker hem.',
      explain: '« Åker hem » ou « går hem » : « hem » sans préposition, jamais « till hem ».'
    },
    {
      id: 'm13-26', type: 'translate',
      fr: 'Viens ici !',
      answer: 'Kom hit!',
      accept: ['Kom hit!'],
      speakText: 'Kom hit!',
      explain: '« Hit » = vers ici. « Dit » serait vers là-bas.'
    },
    {
      id: 'm13-27', type: 'translate',
      fr: 'Ils veulent dormir sur place chez un ami.',
      answer: 'De vill sova över hos en kompis.',
      accept: ['De vill sova över hos en kompis.', 'De vill sova över hos en vän.'],
      speakText: 'De vill sova över hos en kompis.',
      explain: '« Sova över » = dormir sur place (chez quelqu’hui). « Hos » = chez.'
    }
  ]
};