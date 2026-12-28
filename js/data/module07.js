/* ============================================================
   Module 7 — Ville & shopping
   ============================================================ */
window.Module07 = {
  id: '7',
  title: 'Ville & shopping',
  intro: 'Se repérer dans la ville, demander son chemin, faire ses courses et magasiner. Le grand classique : « Hur mycket kostar det? » (Combien ça coûte ?).',

  vocab: [
    { sv: 'stad', fr: 'ville' },
    { sv: 'gata', fr: 'rue' },
    { sv: 'torg', fr: 'place' },
    { sv: 'bro', fr: 'pont' },
    { sv: 'tåg', fr: 'train' },
    { sv: 'buss', fr: 'bus' },
    { sv: 'cykel', fr: 'vélo' },
    { sv: 'bil', fr: 'voiture' },
    { sv: 'butik', fr: 'boutique / magasin' },
    { sv: 'affär', fr: 'magasin (en général)' },
    { sv: 'market', fr: 'supermarché' },
    { sv: 'apotek', fr: 'pharmacie' },
    { sv: 'bank', fr: 'banque' },
    { sv: 'post', fr: 'bureau de poste' },
    { sv: 'bibliotek', fr: 'bibliothèque' },
    { sv: 'skola', fr: 'école' },
    { sv: 'sjukhus', fr: 'hôpital' },
    { sv: 'köpa', fr: 'acheter (inf.)' },
    { sv: 'pris', fr: 'prix' },
    { sv: 'billigt', fr: 'pas cher' },
    { sv: 'dyrt', fr: 'cher' },
    { sv: 'pengar', fr: 'argent' },
    { sv: 'röd', fr: 'rouge' },
    { sv: 'blå', fr: 'bleu' },
    { sv: 'grön', fr: 'vert' },
    { sv: 'svart', fr: 'noir' },
    { sv: 'vit', fr: 'blanc' },
    { sv: 'jacka', fr: 'veste / manteau' },
    { sv: 'skjorta', fr: 'chemise' },
    { sv: 'byxor', fr: 'pantalon (pluriel en suédois !)' }
  ],

  grammar: [
    {
      title: 'Demander le prix : « Hur mycket kostar det? »',
      html: `
<p>Le dialogue du magasin, à connaître par cœur :</p>
<ul>
  <li><i><b>Hur mycket kostar det?</b></i> — Combien ça coûte ?</li>
  <li><i>Det <b>kostar 199 kronor</b>.</i> — Ça coûte 199 couronnes.</li>
  <li><i><b>Det är dyrt!</b></i> — C’est cher !</li>
  <li><i><b>Det är billigt.</b></i> — C’est pas cher.</li>
  <li><i>Jag <b>köper</b> den.</i> — Je l’achète. (familièrement : « den » = « celle-là »)</li>
</ul>
<p>« <b>Kronor</b> » (pluriel de krona) est la monnaie suédoise. On dit « 199 kronor », pas « 199 couronnes » en suédois.</p>
<p>« Pengar » = argent, « kontanter » = espèces, « kort » = carte. « Jag har inte pengar » = je n’ai pas d’argent.</p>`
    },
    {
      title: 'Vêtements & couleurs : les adjectifs',
      html: `
<p>Les couleurs se posent <b>devant</b> le nom, comme en français, et s’accordent avec le genre :</p>
<table class="vocab-table">
  <thead><tr><th>en- (un…)</th><th>ett- (un…)</th><th>exemples</th></tr></thead>
  <tbody>
    <tr><td>röd, blå, grön, svart, vit</td><td>rött, blått, grönt, svart, vitt</td><td>en <b>blå</b> jacka · ett <b>rött</b> äpple</td></tr>
  </tbody>
</table>
<p>« <b>Ny</b> » (nouveau) → « nya » (pluriel), « <b>gammal</b> » (vieux) → « gamla » (pluriel) :</p>
<ul>
  <li><i>Jag köper <b>nya</b> skor.</i> — J’achète des chaussures neuves.</li>
  <li><i>Min bil är <b>gammal</b>.</i> — Ma voiture est vieille.</li>
</ul>
<p>« <b>Byxor</b> » = pantalon : un mot qui se met <b>toujours au pluriel</b> (comme « chaussures » en français). « Jag köper nya byxor » = j’achète un pantalon neuf.</p>`
    },
    {
      title: 'Essayer et se repérer : prova, gå, åka',
      html: `
<p>Essayer un vêtement :</p>
<ul>
  <li><i><b>Kan jag prova det här?</b></i> — Est-ce que je peux essayer ça ?</li>
  <li><i><b>Det passar</b> mig. / <b>Det passar inte.</b></i> — Ça me va / Ça ne me va pas.</li>
</ul>
<p>Se déplacer en ville : <b>gå</b> = aller (à pied), <b>åka</b> = aller (en véhicule) :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Jag <b>går</b> till butiken.</td><td>Je vais à la boutique (à pied).</td></tr>
    <tr><td>Jag <b>åker buss</b> till stan.</td><td>Je vais en ville en bus.</td></tr>
    <tr><td>Jag <b>åker cykel</b> till jobbet.</td><td>Je vais au travail à vélo.</td></tr>
  </tbody>
</table>
<p>Règle : <b>gå</b> (à pied), <b>åka</b> (bus, tåg, bil, cykel…). « Stan » (informel) = le centre-ville.</p>`
    }
  ],

  exercises: [
    {
      id: 'm7-1', type: 'qcm',
      prompt: '___ mycket kostar det?',
      options: ['Hur', 'Var', 'Vad', 'Vem'],
      answer: 0,
      speakText: 'Hur mycket kostar det?',
      explain: '« Hur mycket kostar det? » = Combien ça coûte ? Formule magique du shopping.'
    },
    {
      id: 'm7-2', type: 'qcm',
      prompt: 'Det kostar 100 ___. (monnaie suédoise)',
      options: ['kronor', 'pengar', 'kort', 'priser'],
      answer: 0,
      speakText: 'Det kostar hundra kronor.',
      explain: '« Kronor » (pluriel de krona) = couronnes. C’est la monnaie de la Suède.'
    },
    {
      id: 'm7-3', type: 'qcm',
      prompt: 'Min bil är ___. (vieille)',
      options: ['gammal', 'ny', 'billig', 'stor'],
      answer: 0,
      speakText: 'Min bil är gammal.',
      explain: '« Gammal » = vieux / vieille. « Ny » = nouveau / nouvelle.'
    },
    {
      id: 'm7-4', type: 'qcm',
      prompt: 'Jag köper ___ skor. (neuves, pluriel de ny)',
      options: ['nya', 'ny', 'nytt', 'nyare'],
      answer: 0,
      speakText: 'Jag köper nya skor.',
      explain: '« Skor » (chaussures) est un nom pluriel → l’adjectif prend la forme plurielle « nya » : « nya skor » = des chaussures neuves.'
    },
    {
      id: 'm7-5', type: 'qcm',
      prompt: 'Jag ___ buss till stan.',
      options: ['åker', 'går', 'köper', 'äter'],
      answer: 0,
      speakText: 'Jag åker buss till stan.',
      explain: '« Åka » = aller en véhicule (bus, tåg, cykel…). « Gå » serait pour marcher.'
    },
    {
      id: 'm7-6', type: 'qcm',
      prompt: 'Jag ___ till jobbet till fots.',
      options: ['går', 'åker', 'kör', 'tar'],
      answer: 0,
      speakText: 'Jag går till jobbet till fots.',
      explain: '« Gå » = aller à pied. « Åka » demanderait un véhicule.'
    },
    {
      id: 'm7-7', type: 'qcm',
      prompt: 'Det passar ___. (ça ne me va pas)',
      options: ['inte', 'aldrig', 'nej'],
      answer: 0,
      speakText: 'Det passar inte.',
      explain: '« Inte » = ne… pas, après le verbe : « passar inte » = ne va pas.'
    },
    {
      id: 'm7-8', type: 'fill',
      prompt: 'Hur ___ kostar den här tröjan?',
      word: 'mycket',
      bank: ['mycket', 'många', 'lång', 'stor'],
      explain: '« Hur mycket » = combien (de / cher). Pour le prix, on utilise toujours « hur mycket ».'
    },
    {
      id: 'm7-9', type: 'fill',
      prompt: 'Jag köper en ___ jacka. (bleue)',
      word: 'blå',
      bank: ['blå', 'blått', 'röd', 'rött'],
      explain: '« Jacka » est un nom en- → adjectif « blå » (bleue). « Blått » serait avec un nom ett-.'
    },
    {
      id: 'm7-10', type: 'fill',
      prompt: 'Min skjorta är ___. (rouge)',
      word: 'röd',
      bank: ['röd', 'rött', 'svart', 'vitt'],
      explain: '« Skjorta » est un nom en- → « röd » (rouge). Après « är », l’adjectif reste à sa forme de base (pas de terminaison).'
    },
    {
      id: 'm7-11', type: 'match',
      prompt: 'Associe chaque couleur à sa traduction.',
      pairs: [['röd', 'rouge'], ['blå', 'bleu'], ['grön', 'vert'], ['svart', 'noir'], ['vit', 'blanc']]
    },
    {
      id: 'm7-12', type: 'match',
      prompt: 'Associe chaque lieu à sa traduction.',
      pairs: [['market', 'supermarché'], ['apotek', 'pharmacie'], ['bank', 'banque'], ['post', 'bureau de poste'], ['bibliotek', 'bibliothèque']]
    },
    {
      id: 'm7-13', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Det kostar 249 kronor.',
      options: ['Ça coûte 249 couronnes.', 'Ça coûte 429 couronnes.', 'Ça coûte 294 couronnes.', 'Ça coûte 24 couronnes.'],
      answer: 0,
      explain: '« Tvåhundra fyrtio nio kronor » = 249 couronnes.'
    },
    {
      id: 'm7-14', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Kan jag prova den här jackan?',
      options: ['Est-ce que je peux essayer cette veste ?', 'Est-ce que je peux acheter cette veste ?', 'Où est la cabine d’essayage ?', 'Cette veste est-elle rouge ?'],
      answer: 0,
      explain: '« Prova » = essayer (un vêtement). « Kan jag…? » = est-ce que je peux… ?'
    },
    {
      id: 'm7-15', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'butik',
      explain: 'B-U-T-I-K : « butik » (boutique / magasin).'
    },
    {
      id: 'm7-16', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'pengar',
      explain: 'P-E-N-G-A-R : « pengar » (argent).'
    },
    {
      id: 'm7-17', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'krona',
      explain: 'K-R-O-N-A : « krona » (couronne, la monnaie suédoise).'
    },
    {
      id: 'm7-18', type: 'dictee',
      prompt: 'Écoute et écris le mot (4 lettres).',
      text: 'buss',
      explain: 'B-U-S-S : « buss » (bus).'
    },
    {
      id: 'm7-19', type: 'translate',
      fr: 'Combien ça coûte ?',
      answer: 'Hur mycket kostar det?',
      accept: ['Hur mycket kostar det?', 'Hur mycket kostar det'],
      speakText: 'Hur mycket kostar det?',
      explain: '« Hur mycket kostar det? » = Combien ça coûte ?'
    },
    {
      id: 'm7-20', type: 'translate',
      fr: 'C’est trop cher !',
      answer: 'Det är för dyrt!',
      accept: ['Det är för dyrt!', 'Det är för dyrt.'],
      speakText: 'Det är för dyrt.',
      explain: '« För » = trop. « Dyrt » = cher (forme ett-).'
    },
    {
      id: 'm7-21', type: 'translate',
      fr: 'J’achète des chaussures neuves.',
      answer: 'Jag köper nya skor.',
      accept: ['Jag köper nya skor.'],
      speakText: 'Jag köper nya skor.',
      explain: '« Köpa » → « köper » au présent. « Skor » (chaussures) est un pluriel → « nya ».'
    }
  ]
};
