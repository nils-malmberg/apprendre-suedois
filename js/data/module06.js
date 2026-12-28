/* ============================================================
   Module 6 — Nourriture & restaurants
   ============================================================ */
window.Module06 = {
  id: '6',
  title: 'Nourriture & restaurants',
  intro: 'Commander un café, parler de ce qu’on mange, payer l’addition. On découvre aussi les « mots-mesures » (en skiva, ett glas…) qui rendent le suédois très pratique pour parler de nourriture.',

  vocab: [
    { sv: 'mat', fr: 'nourriture / repas' },
    { sv: 'frukost', fr: 'petit-déjeuner' },
    { sv: 'lunch', fr: 'déjeuner (midi)' },
    { sv: 'middag', fr: 'dîner' },
    { sv: 'fika', fr: 'pause café (tradition suédoise !)' },
    { sv: 'bröd', fr: 'pain' },
    { sv: 'smör', fr: 'beurre' },
    { sv: 'ost', fr: 'fromage' },
    { sv: 'kött', fr: 'viande' },
    { sv: 'fisk', fr: 'poisson' },
    { sv: 'ägg', fr: 'œuf' },
    { sv: 'potatis', fr: 'pomme de terre' },
    { sv: 'tomat', fr: 'tomate' },
    { sv: 'lök', fr: 'oignon' },
    { sv: 'äpple', fr: 'pomme' },
    { sv: 'banan', fr: 'banane' },
    { sv: 'jordgubbar', fr: 'fraises (pluriel de jordgubbe)' },
    { sv: 'kaffe', fr: 'café' },
    { sv: 'te', fr: 'thé' },
    { sv: 'mjölk', fr: 'lait' },
    { sv: 'vatten', fr: 'eau' },
    { sv: 'juice', fr: 'jus' },
    { sv: 'glass', fr: 'glace' },
    { sv: 'choklad', fr: 'chocolat' },
    { sv: 'tårta', fr: 'gâteau (entier)' },
    { sv: 'kaka', fr: 'cookie / petit gâteau' },
    { sv: 'hungrig', fr: 'affamé (adj.)' },
    { sv: 'törstig', fr: 'assoiffé (adj.)' },
    { sv: 'mätt', fr: 'repus / rassasié' },
    { sv: 'god', fr: 'bon (adj.)' }
  ],

  grammar: [
    {
      title: 'Les mots-mesures : en skiva, ett glas, en kopp…',
      html: `
<p>Beaucoup de « nourriture » est <b>indénombrable</b> en suédois (comme « du pain » en français) : <i>bröd, ost, kött, mjölk, kaffe…</i> On ne dit pas « un pain » mais on mesure :</p>
<table class="vocab-table">
  <thead><tr><th>Mot-mesure</th><th>Traduction</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>en skiva</b></td><td>une tranche</td><td>jag äter en skiva bröd (je mange une tranche de pain)</td></tr>
    <tr><td><b>ett glas</b></td><td>un verre</td><td>jag dricker ett glas vatten (je bois un verre d’eau)</td></tr>
    <tr><td><b>en kopp</b></td><td>une tasse</td><td>en kopp kaffe (une tasse de café)</td></tr>
    <tr><td><b>en bit</b></td><td>un morceau</td><td>jag tar en bit tårta (je prends un morceau de gâteau)</td></tr>
    <tr><td><b>en bit</b> + adj.</td><td>—</td><td>en bit god ost (un morceau de bon fromage)</td></tr>
  </tbody>
</table>
<p>En revanche, les fruits sont dénombrables : <i>jag äter ett äpple</i> (je mange une pomme), <i>två bananer</i> (deux bananes).</p>`
    },
    {
      title: 'Au restaurant : commander et payer',
      html: `
<p>Le dialogue type du restaurant, à connaître par cœur :</p>
<ul>
  <li><i><b>Vad kan jag erbjuda dig?</b></i> — Que puis-je vous offrir ?</li>
  <li><i><b>Jag vill ha</b> en glass, tack.</i> — Je voudrais une glace, merci.</li>
  <li><i><b>Jag tar</b> en kaffe.</i> — Je prends un café. (familier, très courant !)</li>
  <li><i><b>Kan jag få</b> regningen?</i> — L’addition, s’il vous plaît ?</li>
  <li><i><b>Vi betalar</b> med kort.</i> — On paie par carte.</li>
</ul>
<p>Mots utiles : <b>meny</b> (la carte), <b>servitör</b> (serveur ou serveuse : le même mot pour les deux), <b>kassa</b> (la caisse), <b>tips</b> (le pourboire, on arrondit souvent).</p>
<p>« <b>Ha</b> » = avoir ; « <b>vill</b> » = vouloir (présent de vilja). « Jag vill ha… » est LA formule magique pour commander poliment.</p>`
    },
    {
      title: 'Manger, boire, et dire que c’est bon',
      html: `
<p>Les verbes de base :</p>
<ul>
  <li><b>äta</b> (manger) → <i>jag äter</i> · <b>dricka</b> (boire) → <i>jag dricker</i></li>
  <li><b>smaka</b> (goûter) → <i>jag smakar</i></li>
</ul>
<p>Adjectifs : <b>god/gott</b> (bon), <b>salt</b> (salé), <b>söt</b> (sucré), <b>varm</b> (chaud), <b>kall</b> (froid) :</p>
<ul>
  <li><i>Maten är <b>god</b>.</i> — La nourriture est bonne.</li>
  <li><i>Kaffet är <b>varmt</b>.</i> — Le café est chaud.</li>
  <li><i>Jag är <b>hungrig</b>.</i> — J’ai faim.</li>
  <li><i>Jag är <b>törstig</b>.</i> — J’ai soif.</li>
</ul>
<p>La tradition du <b>fika</b> : une pause café avec un gâteau, souvent autour de 10h ou 15h, avec collègues ou amis. C’est sacré ! 🍰</p>`
    }
  ],

  exercises: [
    {
      id: 'm6-1', type: 'qcm',
      prompt: 'Jag dricker ___ vatten. (un verre d’eau)',
      options: ['ett glas', 'en skiva', 'en kopp', 'en bit'],
      answer: 0,
      speakText: 'Jag dricker ett glas vatten.',
      explain: '« Ett glas » = un verre. On mesure l’eau, on ne compte pas « des eaux ».'
    },
    {
      id: 'm6-2', type: 'qcm',
      prompt: 'Jag äter ___ bröd. (une tranche de pain)',
      options: ['en skiva', 'ett glas', 'en kopp', 'ett äpple'],
      answer: 0,
      speakText: 'Jag äter en skiva bröd.',
      explain: '« En skiva » = une tranche. Le pain (bröd) est indénombrable : on dit « une tranche de pain ».'
    },
    {
      id: 'm6-3', type: 'qcm',
      prompt: 'Jag vill ___ en glass, tack.',
      options: ['ha', 'vara', 'finnas', 'är'],
      answer: 0,
      speakText: 'Jag vill ha en glass, tack.',
      explain: '« Jag vill ha… » = je voudrais… La formule magique pour commander.'
    },
    {
      id: 'm6-4', type: 'qcm',
      prompt: '___ kan jag erbjuda dig? (serveur au client)',
      options: ['Vad', 'Var', 'Hur', 'Vem'],
      answer: 0,
      speakText: 'Vad kan jag erbjuda dig?',
      explain: '« Vad kan jag erbjuda dig? » = Que puis-je vous offrir ?'
    },
    {
      id: 'm6-5', type: 'qcm',
      prompt: 'Jag är ___. (J’ai soif.)',
      options: ['törstig', 'hungrig', 'mätt', 'god'],
      answer: 0,
      speakText: 'Jag är törstig.',
      explain: '« Jag är törstig » = j’ai soif. « Hungrig » = affamé, « mätt » = repu.'
    },
    {
      id: 'm6-6', type: 'qcm',
      prompt: 'Kaffet ___. (chaud)',
      options: ['varmt', 'kallt', 'sött', 'salt'],
      answer: 0,
      speakText: 'Kaffet är varmt.',
      explain: '« Varmt » = chaud (forme ett-). « Kallt » = froid, « sött » = sucré.'
    },
    {
      id: 'm6-7', type: 'qcm',
      prompt: '___ betalar vi med kort?',
      options: ['Vill', 'Kan', 'Vad', 'Vem'],
      answer: 0,
      speakText: 'Kan vi betala med kort?',
      explain: '« Kan » = peut-on ? « Kan vi betala med kort? » = Peut-on payer par carte ?'
    },
    {
      id: 'm6-8', type: 'fill',
      prompt: 'Jag tar ___ bit tårta till fikat.',
      word: 'en',
      bank: ['en', 'ett', 'en kopp', 'ett glas'],
      explain: '« Bit » est un nom en- → « en bit tårta » = un morceau de gâteau.'
    },
    {
      id: 'm6-9', type: 'fill',
      prompt: 'Jag dricker ___ kopp kaffe till frukost.',
      word: 'en',
      bank: ['en', 'ett', 'två', 'tre'],
      explain: '« Kopp » est un nom en- → « en kopp kaffe » = une tasse de café.'
    },
    {
      id: 'm6-10', type: 'fill',
      prompt: 'Jag är ___. (affamé)',
      word: 'hungrig',
      bank: ['hungrig', 'törstig', 'mätt', 'kall'],
      explain: '« Hungrig » = affamé. « Jag är hungrig » = j’ai faim.'
    },
    {
      id: 'm6-11', type: 'fill',
      prompt: 'Vi betalar med ___. (carte bancaire)',
      word: 'kort',
      bank: ['kort', 'meny', 'tips', 'kassa'],
      explain: '« Med kort » = par carte. (« Med kontant » = en espèces.)'
    },
    {
      id: 'm6-12', type: 'match',
      prompt: 'Associe chaque verbe à sa traduction.',
      pairs: [['äta', 'manger'], ['dricka', 'boire'], ['smaka', 'goûter'], ['beställa', 'commander'], ['betala', 'payer']]
    },
    {
      id: 'm6-13', type: 'match',
      prompt: 'Associe chaque aliment à sa traduction.',
      pairs: [['bröd', 'pain'], ['ost', 'fromage'], ['kött', 'viande'], ['ägg', 'œuf'], ['potatis', 'pomme de terre'], ['äpple', 'pomme (fruit)']]
    },
    {
      id: 'm6-14', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag vill ha en glass och en kopp kaffe.',
      options: ['Je voudrais une glace et une tasse de café.', 'Je voudrais une glace et un verre d’eau.', 'J’ai une glace et un café.', 'Je voudrais deux glaces et un café.'],
      answer: 0,
      explain: '« Jag vill ha… » = je voudrais…'
    },
    {
      id: 'm6-15', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Vi betalar med kort, tack.',
      options: ['On paie par carte, merci.', 'On paie en espèces, merci.', 'L’addition, s’il vous plaît.', 'Merci pour le pourboire.'],
      answer: 0,
      explain: '« Betala med kort » = payer par carte.'
    },
    {
      id: 'm6-16', type: 'dictee',
      prompt: 'Écoute et écris le mot (3 lettres).',
      text: 'ost',
      explain: 'O-S-T : « ost » (fromage).'
    },
    {
      id: 'm6-17', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'kaffe',
      explain: 'K-A-F-F-E : « kaffe » (café).'
    },
    {
      id: 'm6-18', type: 'dictee',
      prompt: 'Écoute et écris le mot (4 lettres).',
      text: 'fika',
      explain: 'F-I-K-A : « fika » (pause café, un mot sacré du suédois !).'
    },
    {
      id: 'm6-19', type: 'dictee',
      prompt: 'Écoute et écris le mot (4 lettres).',
      text: 'smör',
      explain: 'S-M-Ö-R : « smör » (beurre). Le « ö » se prononce comme un « eu ».'
    },
    {
      id: 'm6-20', type: 'translate',
      fr: 'Je voudrais une tasse de café.',
      answer: 'Jag vill ha en kopp kaffe.',
      accept: ['Jag vill ha en kopp kaffe.', 'Jag vill ha en kopp kaffe, tack.'],
      speakText: 'Jag vill ha en kopp kaffe.',
      explain: '« Jag vill ha » + mot-mesure « en kopp » = je voudrais une tasse de…'
    },
    {
      id: 'm6-21', type: 'translate',
      fr: 'Je mange une pomme.',
      answer: 'Jag äter ett äpple.',
      accept: ['Jag äter ett äpple.'],
      speakText: 'Jag äter ett äpple.',
      explain: '« Äta » → « äter » au présent. « Äpple » est un nom ett- → « ett äpple ».'
    }
  ]
};
