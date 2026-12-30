/* ============================================================
   Module 0 — Préparer l’oreille : alphabet et prononciation (Uttal)
   ============================================================ */
window.Module00 = {
  id: '0',
  title: 'Préparer l’oreille',
  intro: 'Avant de parler, il faut savoir écouter. Ce module — l’équivalent de la section « Uttal » (prononciation) de la méthode Rivstart A1+A2 — te donne l’alphabet suédois, les trois voyelles spéciales (å, ä, ö), la différence voyelles longues/courtes, et les sons qui piègent les francophones. On y reviendra tout au long de la méthode : la prononciation suédoise s’entraîne chaque jour.',

  vocab: [
    { sv: 'hej', fr: 'bonjour / salut' },
    { sv: 'hej då', fr: 'au revoir' },
    { sv: 'tack', fr: 'merci' },
    { sv: 'ja', fr: 'oui' },
    { sv: 'nej', fr: 'non' },
    { sv: 'jag', fr: 'je' },
    { sv: 'du', fr: 'tu' },
    { sv: 'vi', fr: 'nous' },
    { sv: 'de', fr: 'ils / elles' },
    { sv: 'det', fr: 'ce / cela (neutre)' },
    { sv: 'här', fr: 'ici' },
    { sv: 'där', fr: 'là' },
    { sv: 'vad', fr: 'quoi ? / que ?' },
    { sv: 'vem', fr: 'qui ?' },
    { sv: 'var', fr: 'où ? / quand ?' },
    { sv: 'hur', fr: 'comment ? / combien ?' },
    { sv: 'Sverige', fr: 'la Suède' },
    { sv: 'svenska', fr: 'le suédois' },
    { sv: 'ett språk', fr: 'une langue' },
    { sv: 'att lära sig', fr: 'apprendre (quelque chose)' },
    { sv: 'bokstav', fr: 'une lettre (de l’alphabet)' },
    { sv: 'ljud', fr: 'un son' }
  ],

  grammar: [
    {
      title: 'L’alphabet suédois (29 lettres)',
      html: `
 <p>Le suédois a <b>29 lettres</b> : les 26 lettres latines classiques (W, X, Y et Z existent, mais ne servent que pour les mots d’emprunt) plus <b>Å, Ä, Ö</b>, qui viennent <b>après le Z</b>.</p>
 <table class="vocab-table">
   <thead><tr><th>Lettre</th><th>Se lit comme…</th><th>Exemple</th></tr></thead>
   <tbody>
     <tr><td>A–Z (usuels)</td><td>presque comme en français</td><td>a, b, c (s), d, e, f, g (g doux de « garage »), h, i, j (y), k, l, m, n, o, p, r, s, t, u, v, w (v), x, y, z</td></tr>
    </tbody>
 </table>
 <p>Particularités à retenir : <b>C</b> se prononce « s » (<i>cirkel</i> = cercle « sir-kel »), <b>G</b> se prononce toujours comme le « g » doux de « garage » (<i>gata</i> = rue « GA-ta »), <b>J</b> se prononce « y » (<i>jag</i> = je « YAG »), et le son « j » de « jour » s’écrit <b>dj</b> (<i>djur</i> = animal « djœr »).</p>`
    },
    {
      title: 'Les trois voyelles spéciales : å, ä, ö',
      html: `
 <table class="vocab-table">
   <thead><tr><th>Lettre</th><th>Prononciation</th><th>Exemples</th></tr></thead>
   <tbody>
     <tr><td><b>Å</b></td><td>comme un « ô » français</td><td><i>tåta</i> (pomme de terre), <i>fågel</i> (oiseau), <i>lång</i> (long)</td></tr>
     <tr><td><b>Ä</b></td><td>comme un « é » français</td><td><i>katt</i> (chat), <i>häst</i> (cheval), <i>grädde</i> (crème)</td></tr>
     <tr><td><b>Ö</b></td><td>comme le « ö » de sœur / cœur</td><td><i>lös</i> (lâche), <i>köpa</i> (acheter), <i>öga</i> (œil)</td></tr>
   </tbody>
 </table>
 <p><b>Attention aux confusions :</b> <b>ä/å/ö changent le sens du mot</b> : <i>kött</i> (viande) ≠ <i>kott</i> (hérisson), <i>söt</i> (doux) ≠ <i>sot</i> (suie). À l’oral c’est parfois flou, mais à l’écrit, <b>l’orthographe compte</b> !</p>`
    },
    {
      title: 'Voyelles courtes et longues',
      html: `
 <p>En suédois, la longueur de la voyelle change le sens du mot :</p>
 <ul>
   <li><b>voyelle courte</b> : suivie de <b>deux consonnes</b> → <i>batt</i> (coupé) « bat »</li>
   <li><b>voyelle longue</b> : suivie d’<b>une seule consonne</b> → <i>båten</i> (le bateau) « bó-ten »</li>
   <li>Exemple célèbre : <i>bet</i> (mord) « bê » ≠ <i>betta</i> (mordre) « bé-ta ».</li>
 </ul>
 <p>Règle simple : <b>une consonne après = voyelle longue</b>, <b>deux consonnes = voyelle courte</b>. Écoute beaucoup : c’est le réflexe qui se crée à l’oreille.</p>`
    },
    {
      title: 'Les sons qui piègent les francophones',
      html: `
 <table class="vocab-table">
   <thead><tr><th>Graphie</th><th>Prononciation</th><th>Exemple</th></tr></thead>
   <tbody>
     <tr><td><b>ch</b></td><td>« ch » (comme « chat »)</td><td><i>tjej</i> (fille) « tchéy »</td></tr>
     <tr><td><b>c</b></td><td>« s » devant e/i/y/ä/ö ; « k » ailleurs</td><td><i>cirkel</i> (cercle) « sir-kel », <i>class</i> « klass »</td></tr>
     <tr><td><b>sj, sc</b></td><td>« ch » (comme « char »)</td><td><i>sju</i> (sept) « chou », <i>scen</i> (scène)</td></tr>
     <tr><td><b>sk</b></td><td>« sh » + k</td><td><i>skola</i> (école) « shko-la »</td></tr>
     <tr><td><b>tj</b></td><td>« tch »</td><td><i>tjugo</i> (vingt) « tchou-go »</td></tr>
     <tr><td><b>dj</b></td><td>« j » (comme « jour »)</td><td><i>djur</i> (animal) « djœr »</td></tr>
     <tr><td><b>ng</b></td><td>« ng » nasal (comme « sing » en anglais)</td><td><i>lång</i> (long)</td></tr>
     <tr><td><b>w</b></td><td>« v »</td><td><i>waffla</i> (waffle) « va-f-la »</td></tr>
     <tr><td><b>r</b></td><td>« r » proche du r français</td><td><i>röd</i> (rouge)</td></tr>
   </tbody>
 </table>`
    },
    {
      title: 'Rythme et intonation',
      html: `
 <p>Le suédois a un rythme saccadé (les Suédois disent <i>« djävlarstakt »</i>, le rythme du diable) : <b>l’accent tombe sur la première syllabe</b> de la plupart des mots.</p>
 <ul>
   <li><i>SVEN-rike</i>, <i>KAF-fe</i>, <i>SKO-la</i>…</li>
   <li>Les questions avec mot-interrogatif (vad, hur, var…) montent légèrement à la fin.</li>
   <li>Ne cherche pas à être parfait : les Suédois apprécient l’effort. <i>Lycka till!</i> (bonne chance !)</li>
 </ul>`
    }
  ],

  exercises: [
    {
      id: 'm0-1', type: 'qcm',
      prompt: 'Combien de lettres a l’alphabet suédois ?',
      options: ['26', '29', '33', '24'],
      answer: 1,
      explain: '26 lettres + Å, Ä, Ö = 29.'
    },
    {
      id: 'm0-2', type: 'qcm', speakText: 'tåta',
      prompt: 'Comment prononcer « å » dans <i>tåta</i> ?',
      options: ['comme « a » de chat', 'comme « ô » de moto', 'comme « ou » de mouche', 'comme « u » de loup'],
      answer: 1,
      explain: 'Å = « ô » : <i>tåta</i> ≈ « tô-ta » (pomme de terre).'
    },
    {
      id: 'm0-3', type: 'qcm', speakText: 'häst',
      prompt: 'Dans <i>häst</i> (cheval), « ä » se prononce comme…',
      options: ['le « a » de chat', 'le « é » de café', 'le « è » de père', 'le « ei » de rein'],
      answer: 1,
      explain: 'Ä = « é » : <i>häst</i> ≈ « hé-st ».'
    },
    {
      id: 'm0-4', type: 'qcm', speakText: 'lös',
      prompt: 'Dans <i>lös</i> (lâche), « ö » se prononce comme…',
      options: ['le « o » de moto', 'le « u » de loup', 'le « ö » de sœur / cœur', 'le « ou » de mouche'],
      answer: 2,
      explain: 'Ö = le « ö » de sœur : <i>lös</i> ≈ « lö » (petit u arrondi).'
    },
    {
      id: 'm0-5', type: 'qcm',
      prompt: 'Dans <i>jag</i> (je), la lettre J se prononce…',
      options: ['« j » (comme jour)', '« y » (comme yes)', '« d »', 'elle est muette'],
      answer: 1,
      explain: 'En suédois, J = « y » : <i>jag</i> ≈ « yag ».'
    },
    {
      id: 'm0-6', type: 'qcm',
      prompt: 'Que signifie <i>hej då</i> ?',
      options: ['bonjour', 'bonne nuit', 'au revoir', 'bon appétit'],
      answer: 2,
      speakText: 'hej då',
      explain: '<i>Hej</i> = salut, <i>då</i> = alors → « salut, alors » = au revoir.'
    },
    {
      id: 'm0-7', type: 'match',
      prompt: 'Associe chaque mot à sa traduction.',
      pairs: [['hej', 'bonjour'], ['tack', 'merci'], ['ja', 'oui'], ['nej', 'non'], ['jag', 'je'], ['du', 'tu']]
    },
    {
      id: 'm0-8', type: 'listen',
      prompt: 'Quel mot entends-tu ?',
      sentence: 'tack',
      options: ['tack', 'tåg', 'tak', 'tjut'],
      answer: 0,
      explain: '« Tack » = merci : « tak » avec une voyelle courte. Le C se prononce « s » (comme le s de « son »).'
    },
    {
      id: 'm0-9', type: 'listen',
      prompt: 'Quelle phrase entends-tu ?',
      sentence: 'Hej, jag heter Anna.',
      options: ['Hej, jag heter Anna.', 'Hej, jag heter Hanna.', 'Hej, du heter Anna.', 'Hej, jag heter Anders.'],
      answer: 0,
      explain: '« Hej, jag heter Anna » = Salut, je m’appelle Anna. Les options sont proches : écoute bien le prénom !'
    },
    {
      id: 'm0-10', type: 'dictee',
      prompt: 'Écoute et écris le mot (3 lettres).',
      text: 'hej',
      explain: 'H + E + J : « hêy » (salut). La H se prononce ici, au début du mot.'
    },
    {
      id: 'm0-11', type: 'dictee',
      prompt: 'Écoute et écris le mot (4 lettres).',
      text: 'tack',
      explain: 'T-A-C-K : « tak ». Le C se prononce « s » (comme le s de « son »), la voyelle est courte.'
    },
    {
      id: 'm0-12', type: 'dictee',
      prompt: 'Écoute et écris le mot (3 lettres).',
      text: 'nej',
      explain: 'N-E-J : « néy » (non).'
    },
    {
      id: 'm0-13', type: 'dictee',
      prompt: 'Écoute et écris le mot (3 lettres).',
      text: 'här',
      explain: 'H-Ä-R : « hêr » (ici). N’oublie pas le Ä !'
    },
    {
      id: 'm0-14', type: 'dictee',
      prompt: 'Écoute et écris le mot (3 lettres).',
      text: 'där',
      explain: 'D-Ä-R : « dêr » (là).'
    },
    {
      id: 'm0-15', type: 'fill',
      prompt: 'Jag heter ___. (moi, je m’appelle)',
      word: 'Anna',
      bank: ['Anna', 'du', 'ja', 'tack'],
      explain: '« Jag heter Anna » = je m’appelle Anna.'
    },
    {
      id: 'm0-16', type: 'fill',
      prompt: 'Jag kommer från ___. (la Suède)',
      word: 'Sverige',
      bank: ['Sverige', 'svenska', 'bokstav', 'ljud'],
      explain: '« Jag kommer från Sverige » = je viens de Suède.'
    },
    {
      id: 'm0-17', type: 'qcm',
      prompt: 'En suédois, l’accent tonique tombe habituellement sur…',
      options: ['la dernière syllabe', 'la première syllabe', 'toutes les syllabes à égalité', 'aucune syllabe'],
      answer: 1,
      explain: 'Rythme suédois : la 1ʳᵉ syllabe est accentuée : SVEN-rike, KAF-fe, SKO-la.'
    },
    {
      id: 'm0-18', type: 'qcm',
      prompt: 'Quel mot contient une voyelle COURTE (suivie de deux consonnes) ?',
      options: ['båten (le bateau)', 'batt (coupé)', 'lång (long)', 'sjuk (malade)'],
      answer: 1,
      explain: '« batt » : la voyelle A est suivie de TT → voyelle courte « bat ». Les autres ont une voyelle longue.'
    },
    {
      id: 'm0-19', type: 'match',
      prompt: 'Associe chaque mot à sa traduction.',
      pairs: [['vad', 'quoi ?'], ['vem', 'qui ?'], ['var', 'où ?'], ['hur', 'comment ?'], ['här', 'ici'], ['där', 'là']]
    },
    {
      id: 'm0-20', type: 'translate',
      prompt: 'Traduis en suédois.',
      fr: 'Merci !',
      answer: 'Tack',
      accept: ['Tack', 'Tack!'],
      speakText: 'Tack',
      explain: '« Tack » = merci. C’est LE mot à retenir en premier.'
    }
  ]
};
