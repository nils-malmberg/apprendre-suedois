/* ============================================================
   Module 10 — Sverige i korthet (géographie, Kapitel 10)
   ============================================================ */
window.Module10 = {
  id: '10',
  title: 'Sverige i korthet',
  intro: 'La Suède en un coup d’œil : géographie, villes, nature et institutions — l’équivalent du Kapitel 10 de Rivstart A1+A2.',

  vocab: [
    { sv: 'Sverige', fr: 'la Suède' },
    { sv: 'Skandinavien', fr: 'la Scandinavie' },
    { sv: 'halvön', fr: 'la péninsule (den skandinaviska halvön)' },
    { sv: 'huvudstad', fr: 'la capitale' },
    { sv: 'land', fr: 'pays (ett land)' },
    { sv: 'stad', fr: 'ville' },
    { sv: 'by', fr: 'village' },
    { sv: 'skog', fr: 'forêt' },
    { sv: 'fjäll', fr: 'montagne (surtout au pluriel)' },
    { sv: 'sjö', fr: 'lac' },
    { sv: 'ö', fr: 'île' },
    { sv: 'hav', fr: 'mer (ett hav)' },
    { sv: 'norr', fr: 'nord (i norr = au nord)' },
    { sv: 'söder', fr: 'sud (i söder = au sud)' },
    { sv: 'kung', fr: 'roi' },
    { sv: 'kungahuset', fr: 'la famille royale (la maison royale)' },
    { sv: 'riksdag', fr: 'le Riksdag (le parlement suédois)' },
    { sv: 'flagga', fr: 'drapeau' },
    { sv: 'krona', fr: 'couronne (monnaie : en krona)' },
    { sv: 'invånare', fr: 'habitant' },
    { sv: 'gräns', fr: 'frontière (på gränsen till = à la frontière de)' },
    { sv: 'känd', fr: 'célèbre (känd för = célèbre pour)' },
    { sv: 'trä', fr: 'bois (le matériau)' },
    { sv: 'stål', fr: 'acier' },
  ],

  grammar: [
    {
      title: 'Les prépositions de lieu : i et på',
      html: `
  <p>Deux prépositions suffisent pour situer un lieu en suédois :</p>
  <ul>
    <li><strong>i</strong> = dans, en (villes, pays, espaces fermés) : <em>i Sverige</em> (en Suède), <em>i Stockholm</em> (à Stockholm), <em>i stan</em> (en ville), <em>i skogen</em> (dans la forêt).</li>
    <li><strong>på</strong> = sur, à (surface, espaces ouverts) : <em>på landet</em> (à la campagne), <em>på en ö</em> (sur une île), <em>på gränsen till Finland</em> (à la frontière avec la Finlande).</li>
  </ul>
  <p>⚠️ « En ville » se dit <strong>i stan</strong>, mais « à la campagne » se dit <strong>på landet</strong> (littéralement « sur le pays »).</p>`
    },
    {
      title: 'Det finns… (il y a)',
      html: `
  <p><strong>Det finns</strong> = « il y a » (littéralement « cela se trouve »). Au singulier, le nom garde son article indéfini ; au pluriel, il n'en prend pas :</p>
  <ul>
    <li><em>Det finns <strong>en</strong> sjö i trädgården.</em> (il y a un lac)</li>
    <li><em>Det finns sjöar i norr.</em> (il y a des lacs au nord)</li>
  </ul>
  <p>Négation : <em>Det finns <strong>inte</strong>…</em> — Question : <em>Finns det…?</em> → <em>Ja, det finns.</em> / <em>Nej, det finns inte.</em></p>
  <p>Exemple : <em>Finns det fjäll i Sverige? — Ja, det finns fjäll i norr.</em></p>`
    },
    {
      title: 'L’accord des adjectifs',
      html: `
  <p>Pour décrire un lieu, l’adjectif s’accorde avec le nom :</p>
  <table>
    <tr><th></th><th>indéfini</th><th>défini / pluriel</th></tr>
    <tr><td>en (utrum)</td><td>en <strong>stor</strong> stad</td><td>den <strong>stora</strong> staden / <strong>stora</strong> städer</td></tr>
    <tr><td>ett (neutrum)</td><td>ett <strong>stort</strong> land</td><td>det <strong>stora</strong> landet / <strong>stora</strong> länder</td></tr>
  </table>
  <p>Astuce : en → forme de base (<em>stor</em>), ett → +t (<em>stort</em>), défini et pluriel → +a (<em>stora</em>).</p>`
    },
    {
      title: 'Les points cardinaux',
      html: `
  <p>Les quatre points cardinaux : <strong>norr</strong> (nord), <strong>söder</strong> (sud), <strong>öst</strong> (est), <strong>väst</strong> (ouest). Avec la préposition <em>i</em>, on emploie la forme en -e ou -r : <em>i norr</em>, <em>i söder</em>, <em>i öster</em>, <em>i väster</em>.</p>
  <p>Pour « au nord de la Suède », on utilise l’adjectif en -ra : <em>norra Sverige</em>, <em>södra Europa</em>.</p>
  <p>Exemple : <em>I norr är det kallare än i söder.</em> (Au nord, il fait plus froid qu’au sud.)</p>`
    },
    {
      title: 'Poser des questions sur un lieu',
      html: `
  <ul>
    <li><em>Var ligger…?</em> = Où se trouve…? → <em>Göteborg ligger i väster.</em></li>
    <li><em>Vad heter…?</em> = Comment s’appelle…? → <em>Han heter Erik.</em> (⚠️ <strong>heter</strong> est invariable)</li>
    <li><em>Hur stor är…?</em> = Quelle est la taille / la surface de…?</li>
    <li><em>Hur många invånare har…?</em> = Combien d’habitants…?</li>
  </ul>`
    },
    {
      title: 'Les chiffres et les faits',
      html: `
  <p>En suédois, les grands nombres s’écrivent avec une <strong>espace</strong> comme séparateur de milliers : <em>407 000</em> (fyrahundrasju tusen). Pour les décimaux, on emploie la <strong>virgule</strong> : <em>10,5 miljoner</em> = 10,5 millions.</p>
  <p>Après un nombre, <em>miljon</em> se met souvent au pluriel : <em>två miljoner invånare</em> (deux millions d’habitants), <em>10,5 miljoner invånare</em>.</p>`
    },
    {
      title: 'Révision : les verbes du moment',
      html: `
  <p>Quatre verbes indispensables pour parler d’un pays :</p>
  <ul>
    <li><strong>heter</strong> (s’appelle) — invariable : <em>Han heter…</em>, <em>Det heter…</em> (jamais « hetas »)</li>
    <li><strong>bor</strong> (habite) : <em>Jag bor i Stockholm.</em></li>
    <li><strong>finns</strong> (il y a) — uniquement dans <em>det finns</em>.</li>
    <li><strong>är</strong> (est) : <em>Stockholm är stort.</em></li>
  </ul>`
    },
  ],

  exercises: [
    {
      id: 'm10-1', type: 'qcm',
      prompt: 'Comment dit-on « la Suède » en suédois ?',
      options: ['Skandinavien', 'Norden', 'Sverige', 'Europa'],
      answer: 2,
      explain: 'Skandinavien = la Scandinavie (la région) ; Sverige = la Suède (le pays).',
    },
    {
      id: 'm10-2', type: 'qcm',
      prompt: 'Quelle ville est la capitale (huvudstad) de la Suède ?',
      options: ['Göteborg', 'Malmö', 'Uppsala', 'Stockholm'],
      answer: 3,
      explain: 'Stockholm est la huvudstad. Göteborg et Malmö sont de grandes villes, mais pas la capitale.',
    },
    {
      id: 'm10-3', type: 'qcm',
      prompt: '« I stan » signifie…',
      options: ['en ville', 'à la campagne', 'au nord', 'sur une île'],
      answer: 0,
      explain: 'i stan = en ville ; le contraire : på landet (à la campagne).',
    },
    {
      id: 'm10-4', type: 'qcm',
      prompt: 'Complétez : Det ___ många sjöar i Sverige.',
      options: ['är', 'finns', 'heter', 'bor'],
      answer: 1,
      explain: 'Det finns = il y a. « Det är » = c’est / c’est que.',
    },
    {
      id: 'm10-5', type: 'qcm',
      prompt: 'Mettez au pluriel : « en stor stad »',
      options: ['stör stad', 'en stor städer', 'stora städer', 'stor städer'],
      answer: 2,
      explain: 'Au pluriel (comme au défini), l’adjectif prend -a : stora städer.',
      hint: 'Rappel : pluriel et défini → adjectif en -a.',
    },
    {
      id: 'm10-6', type: 'qcm',
      prompt: 'Où se trouvent les fjäll (montagnes) en Suède ?',
      options: ['i söder (au sud)', 'i öster (à l’est)', 'i väster (à l’ouest)', 'i norr (au nord)'],
      answer: 3,
      explain: 'I norr finns många fjäll — le nord de la Suède est montagneux.',
    },
    {
      id: 'm10-7', type: 'qcm',
      prompt: '« Känd för » signifie…',
      options: ['célèbre pour', 'à la frontière de', 'loin de', 'habité par'],
      answer: 0,
      explain: 'känd för = célèbre pour : « Sverige är känd för sin musik. »',
    },
    {
      id: 'm10-8', type: 'qcm',
      prompt: 'Où se trouve (ligger) la Suède ?',
      options: ['sur une île de l’Atlantique', 'en Europe centrale', 'sur la péninsule scandinave', 'au sud de l’Europe'],
      answer: 2,
      explain: 'Sverige ligger på den skandinaviska halvön i norra Europa.',
    },
    {
      id: 'm10-9', type: 'match',
      prompt: 'Associez les mots de la nature.',
      pairs: [
        ['en skog', 'une forêt'],
        ['en sjö', 'un lac'],
        ['en ö', 'une île'],
        ['ett hav', 'une mer'],
        ['ett fjäll', 'une montagne'],
        ['en by', 'un village'],
      ],
    },
    {
      id: 'm10-10', type: 'match',
      prompt: 'Associez le pays et ses institutions.',
      pairs: [
        ['Sverige', 'la Suède'],
        ['huvudstaden', 'la capitale'],
        ['en kung', 'un roi'],
        ['kungahuset', 'la famille royale'],
        ['riksdagen', 'le parlement (Riksdagen)'],
        ['en flagga', 'un drapeau'],
      ],
    },
    {
      id: 'm10-11', type: 'match',
      prompt: 'Associez les directions.',
      pairs: [
        ['norr', 'le nord'],
        ['söder', 'le sud'],
        ['i öster', 'à l’est'],
        ['i väster', 'à l’ouest'],
        ['halvön', 'la péninsule'],
      ],
    },
    {
      id: 'm10-12', type: 'match',
      prompt: 'Associez les questions et leur sens.',
      pairs: [
        ['Var ligger… ?', 'Où se trouve… ?'],
        ['Vad heter… ?', 'Comment s’appelle… ?'],
        ['Hur stor är… ?', 'Quelle est la surface de… ?'],
        ['Hur många invånare… ?', 'Combien d’habitants… ?'],
        ['Vilken stad… ?', 'Quelle ville… ?'],
      ],
    },
    {
      id: 'm10-13', type: 'fill',
      prompt: 'Complétez : I ___ finns många fjäll.',
      word: 'norr',
      bank: ['norr', 'söder', 'öster', 'väster'],
      explain: 'I norr = au nord. Le nord de la Suède est montagneux (fjäll).',
      hint: 'Il s’agit d’un point cardinal.',
    },
    {
      id: 'm10-14', type: 'fill',
      prompt: 'Complétez : Stockholm är en stor ___.',
      word: 'stad',
      bank: ['stad', 'by', 'ö', 'land'],
      explain: 'en stad = une ville ; « en stor stad » = une grande ville (accord : en + stor).',
    },
    {
      id: 'm10-15', type: 'fill',
      prompt: 'Complétez : Hon ___ Eriksson. (son nom de famille est Eriksson)',
      word: 'heter',
      bank: ['heter', 'heta', 'hetas', 'het'],
      explain: 'heter = s’appelle (3e personne du présent), toujours invariable : jamais « hetas ».',
    },
    {
      id: 'm10-16', type: 'fill',
      prompt: 'Complétez : ___ det sjöar i norr ?',
      word: 'Finns',
      bank: ['Finns', 'är', 'heter', 'bor'],
      explain: 'Finns det…? = est-ce qu’il y a…? (inversion de « det finns »).',
    },
    {
      id: 'm10-17', type: 'listen',
      prompt: 'Écoutez la phrase, puis choisissez sa traduction.',
      sentence: 'Det finns många sjöar i Sverige.',
      options: [
        'Il y a beaucoup de lacs en Suède.',
        'Il y a peu de lacs en Suède.',
        'Il n’y a pas de lacs en Suède.',
        'Où sont les lacs de Suède ?',
      ],
      answer: 0,
      explain: 'Det finns = il y a ; sjöar = lacs (pluriel de sjö).',
    },
    {
      id: 'm10-18', type: 'listen',
      prompt: 'Écoutez la phrase, puis choisissez sa traduction.',
      sentence: 'I norr finns det många fjäll.',
      options: [
        'Au sud, il y a beaucoup de montagnes.',
        'Au nord, il y a beaucoup de montagnes.',
        'Au nord, il y a beaucoup de forêts.',
        'Au nord, il n’y a pas de montagnes.',
      ],
      answer: 1,
      explain: 'I norr = au nord ; fjäll = montagnes.',
    },
    {
      id: 'm10-19', type: 'listen',
      prompt: 'Écoutez la phrase, puis choisissez sa traduction.',
      sentence: 'Stockholm är Sveriges huvudstad.',
      options: [
        'Stockholm est la plus grande ville.',
        'Göteborg est la capitale de la Suède.',
        'Stockholm est un village suédois.',
        'Stockholm est la capitale de la Suède.',
      ],
      answer: 3,
      explain: 'huvudstad = capitale ; Sveriges = de la Suède (génitif).',
    },
    {
      id: 'm10-20', type: 'listen',
      prompt: 'Écoutez la phrase, puis choisissez sa traduction.',
      sentence: 'Sverige har mer än tio miljoner invånare.',
      options: [
        'La Suède a moins d’un million d’habitants.',
        'La Suède a plus de dix millions d’habitants.',
        'La Suède a dix habitants par kilomètre carré.',
        'La Suède s’appelle « tio miljoner ».',
      ],
      answer: 1,
      explain: 'mer än = plus de ; invånare = habitants.',
    },
    {
      id: 'm10-21', type: 'dictee',
      prompt: 'Dictée — écrivez la phrase en suédois.',
      text: 'Det finns många sjöar i Sverige.',
      explain: 'Det finns + pluriel sans article : Det finns många sjöar. « sjöar » : pluriel de « sjö ».',
    },
    {
      id: 'm10-22', type: 'dictee',
      prompt: 'Dictée — écrivez la phrase en suédois.',
      text: 'I norr finns många fjäll.',
      explain: 'I norr = au nord ; fjäll s’écrit avec ä (les deux l se prononcent).',
    },
    {
      id: 'm10-23', type: 'dictee',
      prompt: 'Dictée — écrivez la phrase en suédois.',
      text: 'Malmö ligger i södra Sverige.',
      explain: 'södra : adjectif en -ra devant un nom de lieu (le sud de la Suède).',
    },
    {
      id: 'm10-24', type: 'translate',
      fr: 'Stockholm est la capitale.',
      answer: 'Stockholm är huvudstaden.',
      accept: ['Stockholm är Sveriges huvudstad.', 'Stockholm är huvudstaden i Sverige.'],
      explain: 'On emploie la forme définie : huvudstaden (la capitale).',
    },
    {
      id: 'm10-25', type: 'translate',
      fr: 'Il y a beaucoup de forêts en Suède.',
      answer: 'Det finns många skogar i Sverige.',
      accept: ['Det finns många skogar.'],
      explain: 'skog → skogar (pluriel en -ar) ; det finns = il y a.',
    },
    {
      id: 'm10-26', type: 'translate',
      fr: 'Où se trouve Göteborg ?',
      answer: 'Var ligger Göteborg?',
      accept: ['Var ligger Göteborg ?'],
      explain: 'Var ligger…? = Où se trouve…?',
    },
    {
      id: 'm10-27', type: 'translate',
      fr: 'La Suède a dix millions d’habitants.',
      answer: 'Sverige har tio miljoner invånare.',
      accept: ['Det finns tio miljoner invånare i Sverige.'],
      explain: 'har = a (verbe ha) ; invånare = habitants.',
    },
    {
      id: 'm10-28', type: 'translate',
      fr: 'Au nord, il y a des montagnes.',
      answer: 'Det finns berg i norr.',
      accept: ['I norr finns berg.', 'I norr finns det berg.'],
      explain: 'berg (pluriel) = des montagnes ; « det finns » en début de phrase ou après « i norr » (ordre inversé, verbe en 2e position).',
    },
  ]
};
