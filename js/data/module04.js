/* ============================================================
   Module 4 — L'ordre des mots : SVO et la règle V2
   ============================================================ */
window.Module04 = {
  id: '4',
  title: 'L’ordre des mots',
  intro: 'Le suédois a une règle d’or pour construire ses phrases : le verbe est toujours en 2ᵉ position (V2). Une fois ce réflexe acquis, tu peux construire des phrases complètes sans hésiter.',

  vocab: [
    { sv: 'först', fr: 'd’abord / en premier' },
    { sv: 'sedan', fr: 'ensuite' },
    { sv: 'senast', fr: 'en dernier' },
    { sv: 'ofta', fr: 'souvent' },
    { sv: 'sällan', fr: 'rarement' },
    { sv: 'hemma', fr: 'à la maison' },
    { sv: 'på jobbet', fr: 'au travail' },
    { sv: 'med', fr: 'avec' },
    { sv: 'utan', fr: 'sans' },
    { sv: 'från', fr: 'de / depuis' },
    { sv: 'till', fr: 'à / vers (direction)' },
    { sv: 'på', fr: 'sur / à' },
    { sv: 'i', fr: 'dans' },
    { sv: 'under', fr: 'sous' },
    { sv: 'över', fr: 'au-dessus de' },
    { sv: 'mellan', fr: 'entre' },
    { sv: 'bakom', fr: 'derrière' },
    { sv: 'framför', fr: 'devant' },
    { sv: 'bredvid', fr: 'à côté de' },
    { sv: 'nära', fr: 'près de' },
    { sv: 'långt', fr: 'loin' },
    { sv: 'snabb', fr: 'rapide' },
    { sv: 'tidig', fr: 'tôt' },
    { sv: 'sent', fr: 'tard (adverbe)' },
    { sv: 'idag', fr: 'aujourd’hui' },
    { sv: 'imorgon', fr: 'demain' },
    { sv: 'igår', fr: 'hier' }
  ],

  grammar: [
    {
      title: 'L’ordre de base : Sujet + Verbe + Objet (SVO)',
      html: `
<p>Comme en français, la phrase « simple » commence par le <b>sujet</b>, suivi du <b>verbe</b> :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Jag äter bröd.</td><td>Je mange du pain.</td></tr>
    <tr><td>Hon pratar franska.</td><td>Elle parle français.</td></tr>
    <tr><td>Vi bor i Stockholm.</td><td>Nous habitons à Stockholm.</td></tr>
  </tbody>
</table>
<p>L’objet (ce dont on parle) vient en général <b>après</b> le verbe, et les compléments (où ? quand ? comment ?) vont souvent en fin de phrase : <i>Jag pratar franska <b>i skolan</b>.</i></p>`
    },
    {
      title: 'La règle V2 : le verbe est TOUJOURS en 2ᵉ position',
      html: `
<p>C’est LA règle du suédois. Dans une phrase affirmative ou interrogative simple, le <b>verbe conjugué occupe toujours la 2ᵉ position</b>. Si tu commences la phrase par autre chose que le sujet (un adverbe, un lieu, un objet…), le sujet passe <b>derrière</b> le verbe :</p>
<table class="vocab-table">
  <thead><tr><th>Phrase normale (S + V)</th><th>Phrase avec V2 (autre chose + V + S)</th></tr></thead>
  <tbody>
    <tr><td>Jag pratar franska.</td><td><b>Idag</b> pratar <b>jag</b> franska. (Aujourd’hui…)</td></tr>
    <tr><td>Jag bor i Paris.</td><td><b>I Paris</b> bor <b>jag</b>. (À Paris…)</td></tr>
    <tr><td>Han kommer från Sverige.</td><td><b>Igår</b> kom <b>han</b> från Sverige. (Hier…)</td></tr>
    <tr><td>Vi ses imorgon.</td><td><b>Imorgon</b> ses <b>vi</b>. (Demain…)</td></tr>
  </tbody>
</table>
<p>À retenir : <b>« Idag pratar jag »</b> est correct, <b>« Idag jag pratar »</b> est une faute classique des francophones. Le verbe « tient la place 2 », le sujet s’adapte.</p>
<p>Les mots de fréquence (<i>ofta, sällan, alltid, ibland…</i>) se placent <b>après le verbe</b> : <i>Jag pratar <b>ofta</b> svenska.</i> · <i>Han kommer <b>sällan</b> hem.</i></p>`
    },
    {
      title: 'Où, quand, combien : les questions V2',
      html: `
<p>Les questions sans mot interrogatif (oui/non) commencent par le <b>verbe</b> :</p>
<ul>
  <li><i><b>Pratar</b> du franska?</i> — Parles-tu français ?</li>
  <li><i><b>Bor</b> du i Paris?</i> — Habites-tu à Paris ?</li>
  <li><i><b>Har</b> du en bil?</i> — As-tu une voiture ?</li>
</ul>
<p>Avec un mot interrogatif (vad, hur, var, vem…), le mot interrogatif est en 1ʳᵉ position et le verbe reste en 2ᵉ :</p>
<ul>
  <li><i><b>Vad</b> heter du?</i> — Comment t’appelles-tu ?</li>
  <li><i><b>Hur</b> mår du?</i> — Comment vas-tu ?</li>
  <li><i><b>Var</b> bor du?</i> — Où habites-tu ?</li>
</ul>
<p>Réponse courte en V2 aussi : <i>Ja, jag gör det.</i> / <i>Nej, jag gör det inte.</i></p>`
    },
    {
      title: 'Les prépositions de base (avec des exemples)',
      html: `
<table class="vocab-table">
  <thead><tr><th>Préposition</th><th>Sens</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>i</b></td><td>dans</td><td>Jag bor i Paris. (J’habite à Paris.)</td></tr>
    <tr><td><b>på</b></td><td>sur / à</td><td>Boken ligger på bordet. (Le livre est sur la table.)</td></tr>
    <tr><td><b>till</b></td><td>à / vers (direction)</td><td>Jag går till jobbet. (Je vais au travail.)</td></tr>
    <tr><td><b>från</b></td><td>de / depuis</td><td>Jag kommer från Frankrike. (Je viens de France.)</td></tr>
    <tr><td><b>med</b></td><td>avec</td><td>Jag går med min bror. (Je vais avec mon frère.)</td></tr>
    <tr><td><b>utan</b></td><td>sans</td><td>Jag kan inte leva utan kaffe. (Je ne peux pas vivre sans café.)</td></tr>
  </tbody>
</table>`
    }
  ],

  exercises: [
    {
      id: 'm4-1', type: 'qcm',
      prompt: 'Quel est l’ordre de base d’une phrase suédoise simple ?',
      options: ['Sujet + Verbe + Objet', 'Verbe + Sujet + Objet', 'Sujet + Objet + Verbe', 'Pas de règle fixe'],
      answer: 0,
      explain: 'SVO, comme en français : « Jag äter bröd » = je mange du pain.'
    },
    {
      id: 'm4-2', type: 'qcm',
      prompt: '« ___ pratar hon franska. » (Aujourd’hui, elle parle français.)',
      options: ['Idag', 'Hon', 'Franska', 'Pratar'],
      answer: 0,
      speakText: 'Idag pratar hon franska.',
      explain: 'Règle V2 : la phrase commence par « idag », donc le verbe est 2ᵉ et le sujet passe après.'
    },
    {
      id: 'm4-3', type: 'qcm',
      prompt: '« I Stockholm ___ jag. » (À Stockholm, j’habite.)',
      options: ['bor', 'bo', 'borra', 'bör'],
      answer: 0,
      speakText: 'I Stockholm bor jag.',
      explain: 'Présent de « bo » = « bor ». « I Stockholm bor jag » = à Stockholm, j’habite.'
    },
    {
      id: 'm4-4', type: 'qcm',
      prompt: '« Hemma ___ min bror. » (À la maison, mon frère dort.)',
      options: ['sover', 'sova', 'sov', 'söv'],
      answer: 0,
      speakText: 'Hemma sover min bror.',
      explain: '« Sova » → « sover » au présent. V2 : « hemma » + verbe + sujet.'
    },
    {
      id: 'm4-5', type: 'qcm',
      prompt: 'Quelle phrase est CORRECTE ?',
      options: ['Idag jag pratar franska.', 'Idag pratar jag franska.', 'Jag pratar idag franka.', 'Pratar idag jag franska.'],
      answer: 1,
      speakText: 'Idag pratar jag franska.',
      explain: 'Le verbe est en 2ᵉ position : « idag » (1) + « pratar » (2) + « jag » (3).'
    },
    {
      id: 'm4-6', type: 'qcm',
      prompt: '« Vi ses ___ » (à bientôt / demain)',
      options: ['imorgon', 'idag', 'igår', 'nu'],
      answer: 0,
      speakText: 'Vi ses imorgon.',
      explain: '« Vi ses » = on se voit (lit. « nous nous voyons »). « Vi ses imorgon » = à demain !'
    },
    {
      id: 'm4-7', type: 'fill',
      prompt: 'Jag pratar ___ svenska. (souvent)',
      word: 'ofta',
      bank: ['ofta', 'sällan', 'hemma', 'idag'],
      explain: '« Ofta » = souvent, après le verbe.'
    },
    {
      id: 'm4-8', type: 'fill',
      prompt: 'Jag bor ___ Paris. (dans)',
      word: 'i',
      bank: ['i', 'på', 'till', 'med'],
      explain: '« I » = dans : « Jag bor i Paris » = j’habite à Paris.'
    },
    {
      id: 'm4-9', type: 'fill',
      prompt: 'Jag går ___ jobbet. (au, direction)',
      word: 'till',
      bank: ['till', 'i', 'från', 'utan'],
      explain: '« Till » marque la direction : « gå till jobbet » = aller au travail.'
    },
    {
      id: 'm4-10', type: 'fill',
      prompt: 'Vi äter ___ kaffe. (sans)',
      word: 'utan',
      bank: ['utan', 'med', 'i', 'till'],
      explain: '« Utan » = sans : « Vi äter utan kaffe » = nous mangeons sans café.'
    },
    {
      id: 'm4-11', type: 'match',
      prompt: 'Associe chaque préposition à son sens.',
      pairs: [['med', 'avec'], ['utan', 'sans'], ['från', 'de / depuis'], ['till', 'à / vers'], ['i', 'dans'], ['på', 'sur / à']]
    },
    {
      id: 'm4-12', type: 'match',
      prompt: 'Associe chaque mot de lieu à sa traduction.',
      pairs: [['under', 'sous'], ['över', 'au-dessus de'], ['mellan', 'entre'], ['bakom', 'derrière'], ['bredvid', 'à côté de'], ['nära', 'près de']]
    },
    {
      id: 'm4-13', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Idag går jag till jobbet.',
      options: ['Aujourd’hui, je vais au travail.', 'Hier, je vais au travail.', 'Aujourd’hui, je viens du travail.', 'Demain, je vais au travail.'],
      answer: 0,
      explain: '« Idag » = aujourd’hui. V2 : « idag går jag ».'
    },
    {
      id: 'm4-14', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag bor bredvid min mamma.',
      options: ['J’habite à côté de ma maman.', 'J’habite derrière ma maman.', 'J’habite loin de ma maman.', 'Ma maman habite à côté de moi.'],
      answer: 0,
      explain: '« Bredvid » = à côté de.'
    },
    {
      id: 'm4-15', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'senast',
      explain: 'S-E-N-A-S-T : « senast » (en dernier).'
    },
    {
      id: 'm4-16', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'sällan',
      explain: 'S-Ä-L-L-A-N : « sällan » (rarement).'
    },
    {
      id: 'm4-17', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'hemma',
      explain: 'H-E-M-M-A : « hemma » (à la maison).'
    },
    {
      id: 'm4-18', type: 'translate',
      fr: 'Demain, je vais à l’école.',
      answer: 'Imorgon går jag till skolan.',
      accept: ['Imorgon går jag till skolan.', 'Jag går till skolan imorgon.'],
      speakText: 'Imorgon går jag till skolan.',
      explain: 'Deux ordres possibles : V2 (« Imorgon går jag… ») ou adverbe en fin de phrase.'
    },
    {
      id: 'm4-19', type: 'translate',
      fr: 'Il habite loin de l’école.',
      answer: 'Han bor långt från skolan.',
      accept: ['Han bor långt från skolan.'],
      speakText: 'Han bor långt från skolan.',
      explain: '« Långt från » = loin de.'
    },
    {
      id: 'm4-20', type: 'translate',
      fr: 'Parles-tu français ?',
      answer: 'Pratar du franska?',
      accept: ['Pratar du franska?', 'Pratar du franska?'],
      speakText: 'Pratar du franska?',
      explain: 'Question oui/non : le verbe passe en tête → « Pratar du franska? ».'
    }
  ]
};
