/* ============================================================
   Module 10 — Adjectifs & comparaisons
   ============================================================ */
window.Module10 = {
  id: '10',
  title: 'Adjectifs & comparaisons',
  intro: 'Décrire les choses : grand, petit, cher, bon… Et comparer : plus grand que, moins cher, le meilleur. La bonne nouvelle : l’adjectif se met devant le nom, comme en français, et s’accorde de façon assez régulière.',

  vocab: [
    { sv: 'stor', fr: 'grand' },
    { sv: 'liten', fr: 'petit' },
    { sv: 'lång', fr: 'long (en longueur)' },
    { sv: 'kort', fr: 'court / court' },
    { sv: 'hög', fr: 'haut / élevé' },
    { sv: 'låg', fr: 'bas / bas (prix bas)' },
    { sv: 'ny', fr: 'nouveau' },
    { sv: 'gammal', fr: 'vieux / vieil' },
    { sv: 'varm', fr: 'chaud' },
    { sv: 'kall', fr: 'froid' },
    { sv: 'god', fr: 'bon / bon' },
    { sv: 'dålig', fr: 'mauvais' },
    { sv: 'trevlig', fr: 'gentil / agréable (personne)' },
    { sv: 'rolig', fr: 'drôle / amusant' },
    { sv: 'tråkig', fr: 'ennuyeux' },
    { sv: 'lätt', fr: 'facile / léger' },
    { sv: 'svår', fr: 'difficile' },
    { sv: 'viktig', fr: 'important' },
    { sv: 'billig', fr: 'pas cher' },
    { sv: 'dyr', fr: 'cher' },
    { sv: 'snabb', fr: 'rapide' },
    { sv: 'söt', fr: 'sucré / mignon' },
    { sv: 'salt', fr: 'salé' },
    { sv: 'sur', fr: 'acide / aigre' },
    { sv: 'fin', fr: 'beau / joli' },
    { sv: 'intressant', fr: 'intéressant' }
  ],

  grammar: [
    {
      title: 'Les formes de l’adjectif : en-, ett-, pluriel, défini',
      html: `
<p>L’adjectif se met <b>devant le nom</b>, comme en français, mais il change de forme selon le genre et le nombre :</p>
<table class="vocab-table">
  <thead><tr><th>Forme</th><th>Exemple avec « stor »</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>en- (singulier)</td><td>en <b>stor</b> stad</td><td>une grande ville</td></tr>
    <tr><td>ett- (singulier)</td><td>ett <b>stort</b> hus</td><td>une grande maison</td></tr>
    <tr><td>pluriel</td><td><b>stora</b> städer</td><td>des grandes villes</td></tr>
    <tr><td>défini singulier</td><td>den <b>stora</b> staden</td><td>la grande ville</td></tr>
    <tr><td>défini pluriel</td><td>de <b>stora</b> städerna</td><td>les grandes villes</td></tr>
  </tbody>
</table>
<p>Après le verbe « <b>är</b> » (être), l’adjectif est <b>invariable</b> (sauf au pluriel défini parfois) : <i>Staden är <b>stor</b>.</i> (La ville est grande.)</p>
<p>Exemples : <i>en <b>ny</b> bil</i> (une nouvelle voiture) · <i>ett <b>nytt</b> hus</i> (une nouvelle maison) · <i><b>nya</b> skor</i> (des chaussures neuves).</p>`
    },
    {
      title: 'Comparaison : -are / -ast, et mer / mest',
      html: `
<p>Deux façons de comparer, comme en français « plus… que » :</p>
<table class="vocab-table">
  <thead><tr><th>Adjectif</th><th>Comparatif (-are)</th><th>Superlatif (-ast)</th></tr></thead>
  <tbody>
    <tr><td>billig (pas cher)</td><td>billig<b>are</b></td><td>billig<b>ast</b></td></tr>
    <tr><td>snabb (rapide)</td><td>snabb<b>are</b></td><td>snabb<b>ast</b></td></tr>
    <tr><td>lång (long)</td><td>lång<b>re</b></td><td>lång<b>st</b></td></tr>
  </tbody>
</table>
<p>Avec des adjectifs longs (intressant, viktig…), on utilise <b>mer / mest</b> :</p>
<ul>
  <li><i>mer <b>intressant</b></i> — plus intéressant</li>
  <li><i>mest <b>viktig</b></i> — le plus important</li>
</ul>
<p>Comparaison avec « <b>än</b> » (que) :</p>
<ul>
  <li><i>Den här är <b>billigare än</b> den andra.</i> — Celui-ci est moins cher que l’autre.</li>
  <li><i>Stockholm är <b>större än</b> Göteborg.</i> — Stockholm est plus grand que Göteborg.</li>
</ul>`
    },
    {
      title: 'Dire ce qu’on aime : gillar, tycka om, tycka att',
      html: `
<p>« <b>Gilla</b> » (aimer) et « <b>tycka om</b> » (aimer, apprécier) sont suivis du nom directement :</p>
<ul>
  <li><i>Jag <b>gillar</b> glass.</i> — J’aime la glace.</li>
  <li><i>Jag <b>tycker om</b> svenska.</i> — J’aime le suédois.</li>
</ul>
<p>« <b>Tycka att</b> » + phrase = trouver que / penser que :</p>
<ul>
  <li><i>Jag <b>tycker att</b> det är <b>lätt</b>.</i> — Je trouve que c’est facile.</li>
  <li><i>Hon <b>tyckte att</b> filmen var <b>rolig</b>.</i> — Elle a trouvé le film drôle.</li>
</ul>
<p>« <b>Lätt</b> » = facile (mais aussi « léger ») · « <b>svår</b> » = difficile. « Det är lätt » = c’est facile. « Det är <b>svårt</b> » = c’est difficile (le « det » désigne une chose ett-, donc l’adjectif prend la forme -t)</p>`
    }
  ],

  exercises: [
    {
      id: 'm10-1', type: 'qcm',
      prompt: 'Min syster har ___ hår. (long)',
      options: ['långt', 'lång', 'längre', 'långast'],
      answer: 0,
      speakText: 'Min syster har långt hår.',
      explain: '« Hår » est un nom ett- → adjectif en forme -t : « långt hår ».'
    },
    {
      id: 'm10-2', type: 'qcm',
      prompt: 'Staden är ___. (grand)',
      options: ['stor', 'större', 'stort', 'stora'],
      answer: 0,
      speakText: 'Staden är stor.',
      explain: 'Après « är », l’adjectif reste à sa forme de base (singulier) : « stor ».'
    },
    {
      id: 'm10-3', type: 'qcm',
      prompt: 'Jag har en ___ bil. (nouvelle)',
      options: ['ny', 'nytt', 'nya', 'nys'],
      answer: 0,
      speakText: 'Jag har en ny bil.',
      explain: '« Bil » est un nom en- → « ny » (base). « Nytt » serait avec un nom ett-.'
    },
    {
      id: 'm10-4', type: 'qcm',
      prompt: 'Vi bor i ett ___ hus. (grand)',
      options: ['stort', 'stor', 'stora', 'större'],
      answer: 0,
      speakText: 'Vi bor i ett stort hus.',
      explain: '« Hus » est un nom ett- → « stort ». « Ett stort hus » = une grande maison.'
    },
    {
      id: 'm10-5', type: 'qcm',
      prompt: 'Umeå är ___ än Göteborg. (petit)',
      options: ['mindre', 'liten', 'lilla', 'minst'],
      answer: 0,
      speakText: 'Umeå är mindre än Göteborg.',
      explain: 'Le comparatif de « liten » (petit) est « mindre » (plus petit). Le superlatif est « minst ».'
    },
    {
      id: 'm10-6', type: 'qcm',
      prompt: 'Den här bilen är ___ än den där. (rapide)',
      options: ['snabbare', 'snabbast', 'mer snabb', 'snabb'],
      answer: 0,
      speakText: 'Den här bilen är snabbare än den där.',
      explain: 'Comparatif en -are : « snabb » → « snabbare ». On compare avec « än » (que).'
    },
    {
      id: 'm10-7', type: 'qcm',
      prompt: 'Stockholm är den ___ staden i Sverige. (grand)',
      options: ['största', 'större', 'storare', 'stor'],
      answer: 0,
      speakText: 'Stockholm är den största staden i Sverige.',
      explain: 'Superlatif : « den största » = le plus grand. Avec un nom en-, on garde « den ».'
    },
    {
      id: 'm10-8', type: 'qcm',
      prompt: 'Jag tycker att svenska är ___. (facile)',
      options: ['lätt', 'lättare', 'lättast', 'mer lätt'],
      answer: 0,
      speakText: 'Jag tycker att svenska är lätt.',
      explain: '« Lätt » = facile. Après « är », forme de base. Pas de « mer » : « lätt » est court.'
    },
    {
      id: 'm10-9', type: 'qcm',
      prompt: 'Det här huset är ___. (nouveau)',
      options: ['nytt', 'ny', 'nya', 'nys'],
      answer: 0,
      speakText: 'Det här huset är nytt.',
      explain: '« Hus » est ett- → « nytt ». Après « är » avec un sujet neutre, forme -t.'
    },
    {
      id: 'm10-10', type: 'match',
      prompt: 'Associe chaque adjectif à sa traduction.',
      pairs: [['stor', 'grand'], ['liten', 'petit'], ['billig', 'pas cher'], ['dyr', 'cher'], ['snabb', 'rapide'], ['tråkig', 'ennuyeux']]
    },
    {
      id: 'm10-11', type: 'match',
      prompt: 'Associe chaque comparatif / superlatif à sa traduction.',
      pairs: [['billigare', 'moins cher'], ['större', 'plus grand'], ['längre', 'plus long'], ['billigast', 'le moins cher'], ['mest intressant', 'le plus intéressant']]
    },
    {
      id: 'm10-12', type: 'fill',
      prompt: 'Min bil är ___. (nouvelle, nom en-)',
      word: 'ny',
      bank: ['ny', 'nytt', 'nya', 'nys'],
      explain: '« Bil » est en- → « ny ». Après « är », l’adjectif reste à la base (singulier en-).'
    },
    {
      id: 'm10-13', type: 'fill',
      prompt: 'De här byxorna är ___. (nouvelles, pluriel)',
      word: 'nya',
      bank: ['nya', 'ny', 'nytt', 'nys'],
      explain: 'Pluriel → « nya ». « De här byxorna är nya » = ces pantalons sont neufs.'
    },
    {
      id: 'm10-14', type: 'fill',
      prompt: 'Köpenhamn är ___ än Göteborg. (grand)',
      word: 'större',
      bank: ['större', 'storare', 'största', 'stor'],
      explain: '« Stor » est irrégulier au comparatif : « större » (pas « *storare »). Le superlatif est « största ».'
    },
    {
      id: 'm10-15', type: 'fill',
      prompt: 'Jag gillar ___ glass. (sucrée)',
      word: 'söt',
      bank: ['söt', 'sött', 'sötta', 'sötast'],
      explain: 'Devant un nom sans article, l’adjectif reste à la base, même avec un nom ett- : « söt glass ».'
    },
    {
      id: 'm10-16', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Stockholm är större än Göteborg.',
      options: [
        'Stockholm est plus grand que Göteborg.',
        'Stockholm est plus petit que Göteborg.',
        'Göteborg est plus grand que Stockholm.',
        'Stockholm est aussi grand que Göteborg.'
      ],
      answer: 0,
      explain: '« Större » = plus grand (comparatif de stor). « Än » = que.'
    },
    {
      id: 'm10-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Det är en trevlig stad.',
      options: [
        'C’est une ville agréable.',
        'C’est une ville ennuyeuse.',
        'La ville est grande.',
        'C’est un jour agréable.'
      ],
      answer: 0,
      explain: '« Trevlig » = agréable (pour une personne ou un lieu). « Stad » = ville.'
    },
    {
      id: 'm10-18', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'billig',
      explain: 'B-I-L-L-I-G : « billig » (pas cher).'
    },
    {
      id: 'm10-19', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'tråkig',
      explain: 'T-R-Å-K-I-G : « tråkig » (ennuyeux). Le « å » se prononce « o ».'
    },
    {
      id: 'm10-20', type: 'dictee',
      prompt: 'Écoute et écris le mot (7 lettres).',
      text: 'största',
      explain: 'S-T-Ö-R-S-T-A : « största » (le plus grand, superlatif de stor).'
    },
    {
      id: 'm10-21', type: 'translate',
      fr: 'Ma ville est plus grande que la tienne.',
      answer: 'Min stad är större än din.',
      accept: ['Min stad är större än din.'],
      speakText: 'Min stad är större än din.',
      explain: 'Comparatif : « större än » = plus grand que. « Din » = la tienne.'
    },
    {
      id: 'm10-22', type: 'translate',
      fr: 'J’aime le suédois.',
      answer: 'Jag gillar svenska.',
      accept: ['Jag gillar svenska.', 'Jag tycker om svenska.'],
      speakText: 'Jag gillar svenska.',
      explain: '« Gilla » = aimer, suivi directement du nom. « Tycka om » marche aussi.'
    },
    {
      id: 'm10-23', type: 'translate',
      fr: 'C’est trop cher !',
      answer: 'Det är för dyrt.',
      accept: ['Det är för dyrt.', 'Det är för dyrt!'],
      speakText: 'Det är för dyrt.',
      explain: '« För » = trop. « Dyr » → « dyrt » (forme ett-, le « det » désigne une chose neutre).'
    }
  ]
};
