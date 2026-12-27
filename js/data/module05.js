/* ============================================================
   Module 5 — Famille & maison
   ============================================================ */
window.Module05 = {
  id: '5',
  title: 'Famille & maison',
  intro: 'Parler de sa famille, présenter les siens, décrire sa maison. Tu apprends aussi les possessifs (min, din, hans, hennes…) qui collent au nom, comme les articles définis.',

  vocab: [
    { sv: 'familj', fr: 'famille' },
    { sv: 'mamma', fr: 'maman' },
    { sv: 'pappa', fr: 'papa' },
    { sv: 'syskon', fr: 'frère / sœur (au pluriel : frères et sœurs)' },
    { sv: 'bror', fr: 'frère' },
    { sv: 'syster', fr: 'sœur' },
    { sv: 'ett barn', fr: 'un enfant' },
    { sv: 'son', fr: 'fils' },
    { sv: 'dotter', fr: 'fille' },
    { sv: 'make', fr: 'mari' },
    { sv: 'maka', fr: 'femme (épouse)' },
    { sv: 'föräldrar', fr: 'parents' },
    { sv: 'storföräldrar', fr: 'grands-parents' },
    { sv: 'mormor', fr: 'grand-mère (côté mère)' },
    { sv: 'morfar', fr: 'grand-père (côté mère)' },
    { sv: 'farmor', fr: 'grand-mère (côté père)' },
    { sv: 'farfar', fr: 'grand-père (côté père)' },
    { sv: 'pojkvän', fr: 'petit ami' },
    { sv: 'flickvän', fr: 'petite amie' },
    { sv: 'granne', fr: 'voisin / voisine' },
    { sv: 'hem', fr: 'foyer / chez soi' },
    { sv: 'lägenhet', fr: 'appartement' },
    { sv: 'sovrum', fr: 'chambre à coucher' },
    { sv: 'badrum', fr: 'salle de bain' },
    { sv: 'vardagsrum', fr: 'salon' },
    { sv: 'trappor', fr: 'escalier (pluriel)' },
    { sv: 'trädgård', fr: 'jardin' },
    { sv: 'garage', fr: 'garage' },
    { sv: 'källare', fr: 'sous-sol / cave' },
    { sv: 'tak', fr: 'toit' }
  ],

  grammar: [
    {
      title: 'Les possessifs : min, din, hans, hennes…',
      html: `
<p>Le suédois ne dit pas « à moi » / « à elle » mais pose un possessif <b>devant le nom</b>, qui s’accorde avec le <b>genre</b> du nom :</p>
<table class="vocab-table">
  <thead><tr><th>Français</th><th>+ nom en- (un…)</th><th>+ nom ett- (un…)</th></tr></thead>
  <tbody>
    <tr><td>mon / ma</td><td><b>min</b> bok, <b>min</b> mamma</td><td><b>mitt</b> hus, <b>mitt</b> barn</td></tr>
    <tr><td>ton / ta</td><td><b>din</b> bror</td><td><b>ditt</b> hem</td></tr>
    <tr><td>notre</td><td><b>vår</b> familj</td><td><b>vårt</b> hus</td></tr>
    <tr><td>son / sa</td><td colspan="2"><b>hans</b> (invariable) : hans bil, hans hus</td></tr>
    <tr><td>sa / son</td><td colspan="2"><b>hennes</b> (invariable) : hennes mamma, hennes barn</td></tr>
    <tr><td>leur</td><td colspan="2"><b>deras</b> (invariable) : deras hus</td></tr>
  </tbody>
</table>
<p>Au pluriel : <i>mina böcker, mitt… mina barn</i> (min → <b>mina</b> au pluriel ; ditt → <b>dina</b> ; vår → <b>våra</b>).</p>
<p>Exemples : <i>Det är <b>mitt</b> hus.</i> (C’est ma maison.) · <i><b>Dina</b> föräldrar bor i Paris.</i> (Tes parents habitent à Paris.)</p>`
    },
    {
      title: 'Présenter les siens : « det här är… »',
      html: `
<p>« <b>Det här är…</b> » = « c’est ici… » → utilisé pour présenter quelqu’un (comme « voici ») :</p>
<ul>
  <li><i>Det här är <b>min</b> mamma.</i> — Voici ma maman.</li>
  <li><i>Det här är <b>min</b> bror. Han heter Lars.</i> — Voici mon frère. Il s’appelle Lars.</li>
  <li><i>Det är <b>vårt</b> hus.</i> — C’est notre maison.</li>
</ul>
<p>Et pour dire « chez » : <b>hemma hos</b> + nom (sans possessif !) :</p>
<ul>
  <li><i>Jag bor <b>hemma hos</b> min mamma.</i> — J’habite chez ma maman.</li>
  <li><i>Vi ses <b>hemma hos</b> Anna.</i> — On se voit chez Anna.</li>
</ul>`
    },
    {
      title: 'Le pluriel en pratique',
      html: `
<p>Avec le vocabulaire du module, applique les règles du module 2 :</p>
<table class="vocab-table">
  <thead><tr><th>Singulier</th><th>Pluriel</th><th>Pluriel défini</th></tr></thead>
  <tbody>
    <tr><td>en bok</td><td>böcker</td><td>böckerna</td></tr>
    <tr><td>en flicka</td><td>flickor</td><td>flickorna</td></tr>
    <tr><td>ett barn</td><td>barn (invariable)</td><td>barnen</td></tr>
    <tr><td>ett syskon</td><td>syskon (invariable)</td><td>syskonen</td></tr>
    <tr><td>en granne</td><td>grannar</td><td>grannarna</td></tr>
  </tbody>
</table>
<p>Avec un nombre, le pluriel seul suffit : <i>jag har två <b>syskon</b></i> (j’ai deux frères et/ou sœurs), <i>tre <b>barn</b></i>.</p>`
    }
  ],

  exercises: [
    {
      id: 'm5-1', type: 'qcm',
      prompt: 'Det här ___ min mamma.',
      options: ['är', 'har', 'finns', 'vara'],
      answer: 0,
      speakText: 'Det här är min mamma.',
      explain: '« Det här är… » = voici… / c’est… (pour présenter quelqu’un).'
    },
    {
      id: 'm5-2', type: 'qcm',
      prompt: 'Jag har ___ hus. (ma / mon, avec ett hus)',
      options: ['mitt', 'min', 'hennes', 'din'],
      answer: 0,
      speakText: 'Jag har mitt hus.',
      explain: '« Hus » est un nom ett- → possessif « mitt » (comme « mitt barn »).'
    },
    {
      id: 'm5-3', type: 'qcm',
      prompt: '___ mamma bor i Paris. (Sa, côté féminin)',
      options: ['Hennes', 'Hans', 'Hems', 'Hennes'],
      answer: 0,
      speakText: 'Hennes mamma bor i Paris.',
      explain: '« Hennes » = sa (à elle). « Hans » = sa (à lui). Les deux se prononcent pareil !'
    },
    {
      id: 'm5-4', type: 'qcm',
      prompt: 'Jag bor hemma ___ min mamma.',
      options: ['hos', 'i', 'till', 'på'],
      answer: 0,
      speakText: 'Jag bor hemma hos min mamma.',
      explain: '« Hemma hos » + nom = chez. « Jag bor hemma hos min mamma » = j’habite chez ma maman.'
    },
    {
      id: 'm5-5', type: 'qcm',
      prompt: 'Vi har två ___. (enfants, pluriel de ett barn)',
      options: ['barn', 'barnen', 'ett barn', 'barna'],
      answer: 0,
      speakText: 'Vi har två barn.',
      explain: '« Barn » est invariable au pluriel. Avec un nombre, pas d’article : « två barn ».'
    },
    {
      id: 'm5-6', type: 'qcm',
      prompt: 'Jag har två ___. (voisins, pluriel de en granne)',
      options: ['grannar', 'granen', 'grannorna', 'granne'],
      answer: 0,
      speakText: 'Jag har två grannar.',
      explain: '« Granne » → « grannar » au pluriel (-e devient -ar, comme en français « voisin » → « voisins »).'
    },
    {
      id: 'm5-7', type: 'fill',
      prompt: 'Det här är ___ bror. Han heter Lars.',
      word: 'min',
      bank: ['min', 'mitt', 'hans', 'hennes'],
      explain: '« Bror » est un nom en- → « min bror » (mon frère).'
    },
    {
      id: 'm5-8', type: 'fill',
      prompt: 'Hennes ___ heter Sara.',
      word: 'syster',
      bank: ['syster', 'bror', 'son', 'dotter'],
      explain: '« Syster » = sœur. « Hennes syster » = sa sœur.'
    },
    {
      id: 'm5-9', type: 'fill',
      prompt: 'Jag bor ___ en liten lägenhet.',
      word: 'i',
      bank: ['i', 'på', 'till', 'hos'],
      explain: '« I » = dans : « bor i en lägenhet » = habiter dans un appartement.'
    },
    {
      id: 'm5-10', type: 'fill',
      prompt: 'Min granne bor ___ huset.',
      word: 'bredvid',
      bank: ['bredvid', 'bakom', 'under', 'i'],
      explain: '« Bredvid » = à côté de. (Attention : « bakom » = derrière, « under » = sous.)'
    },
    {
      id: 'm5-11', type: 'match',
      prompt: 'Associe chaque mot de famille à sa traduction.',
      pairs: [['mamma', 'maman'], ['pappa', 'papa'], ['bror', 'frère'], ['syster', 'sœur'], ['son', 'fils'], ['dotter', 'fille']]
    },
    {
      id: 'm5-12', type: 'match',
      prompt: 'Associe chaque pièce à sa traduction.',
      pairs: [['sovrum', 'chambre'], ['badrum', 'salle de bain'], ['trädgård', 'jardin'], ['källare', 'cave'], ['garage', 'garage']]
    },
    {
      id: 'm5-13', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Det här är min mamma och min bror.',
      options: ['Voici ma maman et mon frère.', 'Voici mon papa et ma sœur.', 'Ma maman et mon frère sont ici.', 'Voici mon papa et mon frère.'],
      answer: 0,
      explain: '« Det här är… » = voici…'
    },
    {
      id: 'm5-14', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag bor hemma hos min farmor.',
      options: ['J’habite chez ma grand-mère (côté père).', 'J’habite chez ma grand-mère (côté mère).', 'J’habite dans la ferme.', 'Ma grand-mère habite chez moi.'],
      answer: 0,
      explain: '« Farmor » = grand-mère du côté du père (far + mor). « Mormor » serait côté mère.'
    },
    {
      id: 'm5-15', type: 'dictee',
      prompt: 'Écoute et écris le mot (4 lettres).',
      text: 'bror',
      explain: 'B-R-O-R : « bror » (frère).'
    },
    {
      id: 'm5-16', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'syster',
      explain: 'S-Y-S-T-E-R : « syster » (sœur).'
    },
    {
      id: 'm5-17', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'mormor',
      explain: 'M-O-R-M-O-R : « mormor » (grand-mère, côté mère).'
    },
    {
      id: 'm5-18', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'hemma',
      explain: 'H-E-M-M-A : « hemma » (à la maison / chez soi).'
    },
    {
      id: 'm5-19', type: 'translate',
      fr: 'Voici ma sœur. Elle s’appelle Anna.',
      answer: 'Det här är min syster. Hon heter Anna.',
      accept: ['Det här är min syster. Hon heter Anna.'],
      speakText: 'Det här är min syster. Hon heter Anna.',
      explain: '« Det här är… » pour présenter, « hon heter » = elle s’appelle.'
    },
    {
      id: 'm5-20', type: 'translate',
      fr: 'Nos parents habitent à Stockholm.',
      answer: 'Våra föräldrar bor i Stockholm.',
      accept: ['Våra föräldrar bor i Stockholm.'],
      speakText: 'Våra föräldrar bor i Stockholm.',
      explain: '« Våra » = nos (pluriel de vår). « Föräldrar » = parents (déjà au pluriel).'
    },
    {
      id: 'm5-21', type: 'translate',
      fr: 'J’habite chez mon petit ami.',
      answer: 'Jag bor hemma hos min pojkvän.',
      accept: ['Jag bor hemma hos min pojkvän.'],
      speakText: 'Jag bor hemma hos min pojkvän.',
      explain: '« Hemma hos » + possessif : « bor hemma hos min pojkvän » = habite chez mon petit ami.'
    }
  ]
};
