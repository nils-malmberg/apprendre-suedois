/* ============================================================
   Module 17 — Raconter et décrire  [A2/B1]
   ============================================================ */
window.Module17 = {
  id: '17',
  title: 'Raconter & décrire',
  intro: 'Raconter une histoire, décrire un lieu, parler au passif : « boken som jag läste » (le livre que j’ai lu), « man kan parkera här » (on peut stationner ici), « maten lagas hemma » (la nourriture est cuisinée à la maison). Le pronom relatif « som », l’impersonnel « man », le passif, et les expressions du temps pour bien dérouler ton récit.',

  vocab: [
    { sv: 'som', fr: 'qui / que (pronom relatif)' },
    { sv: 'man', fr: 'on (impersonnel)' },
    { sv: 'först', fr: 'd’abord' },
    { sv: 'sedan', fr: 'ensuite / puis' },
    { sv: 'senare', fr: 'plus tard' },
    { sv: 'efter det', fr: 'après cela' },
    { sv: 'till slut', fr: 'en fin' },
    { sv: 'plötsligt', fr: 'soudain' },
    { sv: 'samtidigt', fr: 'en même temps' },
    { sv: 'medan', fr: 'pendant que' },
    { sv: 'när', fr: 'quand' },
    { sv: 'bygga', fr: 'construire' },
    { sv: 'skriva', fr: 'écrire' },
    { sv: 'översätta', fr: 'traduire' },
    { sv: 'berättelse', fr: 'histoire / récit' },
    { sv: 'historia', fr: 'histoire' },
    { sv: 'beskriva', fr: 'décrire' },
    { sv: 'vy', fr: 'vue' },
    { sv: 'landsbygd', fr: 'campagne' },
    { sv: 'stad', fr: 'ville' },
    { sv: 'plats', fr: 'lieu / place' },
    { sv: 'upplevelse', fr: 'expérience' },
    { sv: 'minne', fr: 'souvenir' },
    { sv: 'komma ihåg', fr: 'se souvenir' }
  ],

  grammar: [
    {
      title: 'Le pronom relatif « som » (qui / que)',
      html: `
<p>En suédois, un seul pronom relatif fait tout le travail : <b>« som »</b>. Il remplace <b>qui</b> ET <b>que</b> (pour les personnes et les choses) :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Den man <b>som</b> bor här är min granne.</td><td>L’homme qui habite ici est mon voisin.</td></tr>
    <tr><td>Boken <b>som</b> jag läste var bra.</td><td>Le livre que j’ai lu était bon.</td></tr>
    <tr><td>Huset <b>som</b> byggdes 1900 är gammalt.</td><td>La maison qui a été construite en 1900 est ancienne.</td></tr>
  </tbody>
</table>
<p>« Som » se place juste après le mot qu’il remplace. C’est le connecteur n°1 pour décrire et raconter !</p>`
    },
    {
      title: '« Man » : on (l’impersonnel)',
      html: `
<p>Pour dire <b>« on »</b> (impersonnel), on utilise <b>« man »</b> :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td><b>Man</b> kan parkera här.</td><td>On peut stationner ici.</td></tr>
    <tr><td><b>Man</b> säger att det är vackert.</td><td>On dit que c’est beau.</td></tr>
    <tr><td><b>Man</b> vet aldrig.</td><td>On ne sait jamais.</td></tr>
  </tbody>
</table>
<p>« Man » est très utilisé à l’oral, même quand on parle de soi. À l’écrit formel, on préfère parfois « vi » ou le passif.</p>`
    },
    {
      title: 'Le passif : -s et har + supin passif',
      html: `
<p>Le passif suédois est simple : on ajoute <b>-s</b> au verbe au présent, et le sujet devient ce qui reçoit l’action :</p>
<table class="vocab-table">
  <thead><tr><th>Actif</th><th>Passif</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>De lagar maten.</td><td>Maten <b>lagas</b> hemma.</td><td>La nourriture est cuisinée à la maison.</td></tr>
    <tr><td>De översätter boken.</td><td>Boken <b>översätts</b> till svenska.</td><td>Le livre est traduit en suédois.</td></tr>
    <tr><td>De bygger huset.</td><td>Här <b>byggs</b> ett nytt hus.</td><td>On construit un nouveau bâtiment ici.</td></tr>
  </tbody>
</table>
<p>Passif passé : « huset <b>byggdes</b> 1900 » (la maison a été construite en 1900). Passif + har : « huset har <b>byggts</b> » (la maison a été construite).</p>`
    },
    {
      title: 'Le temps du récit : d’abord, ensuite, en fin…',
      html: `
<p>Pour dérouler ton histoire dans le bon ordre, on utilise des expressions de temps :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>först</b></td><td>d’abord</td><td><i>Först åt vi frukost.</i></td></tr>
    <tr><td><b>sedan</b></td><td>ensuite / puis</td><td><i>Sedan tog vi tåget.</i></td></tr>
    <tr><td><b>plötsligt</b></td><td>soudain</td><td><i>Plötsligt började det regna.</i></td></tr>
    <tr><td><b>efter det</b></td><td>après cela</td><td><i>Efter det åkte vi hem.</i></td></tr>
    <tr><td><b>till slut</b></td><td>en fin</td><td><i>Till slut kom vi fram.</i></td></tr>
  </tbody>
</table>
<p>« Medan » (pendant que) et « när » (quand) relient deux actions : « Jag läste medan det regnade » (je lisais pendant qu’il pleuvait).</p>`
    },
    {
      title: 'Décrire un lieu',
      html: `
<p>Le vocabulaire pour décrire où tu es : ville, campagne, vue, lieu…</p>
<ul>
  <li><i><b>Det ligger</b> nära stan.</i> — C’est situé près de la ville. (« ligga » = être situé)</li>
  <li><i><b>Det finns</b> en park här.</i> — Il y a un parc ici. (« finnas » = exister, y avoir)</li>
  <li><i><b>Vyn</b> är fantastisk.</i> — La vue est fantastique.</li>
  <li><i><b>Landsbygden</b> är vacker.</i> — La campagne est belle.</li>
</ul>
<p>« Det finns » = il y a (existence) — déjà vu au module 3. « Det ligger » = c’est situé (position). Les deux sont indispensables pour décrire un lieu !</p>`
    }
  ],

  exercises: [
    {
      id: 'm17-1', type: 'qcm',
      prompt: 'Boken ___ jag läste var bra. (que)',
      options: ['som', 'att', 'när', 'man'],
      answer: 0,
      speakText: 'Boken som jag läste var bra.',
      explain: '« Som » = que / qui (pronom relatif, pour les personnes et les choses).'
    },
    {
      id: 'm17-2', type: 'qcm',
      prompt: '___ kan parkera här. (On)',
      options: ['Man', 'Jag', 'Du', 'Hon'],
      answer: 0,
      speakText: 'Man kan parkera här.',
      explain: '« Man » = on (impersonnel). « Man kan parkera här » = on peut stationner ici.'
    },
    {
      id: 'm17-3', type: 'qcm',
      prompt: 'Boken ___ till svenska. (est traduite)',
      options: ['översätts', 'översätter', 'översätta', 'översatte'],
      answer: 0,
      speakText: 'Boken översätts till svenska.',
      explain: 'Passif présent = verbe + « -s » : översätta → översätts. « Till svenska » = en suédois.'
    },
    {
      id: 'm17-4', type: 'qcm',
      prompt: '___ kom hon hem. (Puis)',
      options: ['Sedan', 'Först', 'Till', 'Medan'],
      answer: 0,
      speakText: 'Sedan kom hon hem.',
      explain: '« Sedan » = ensuite / puis. « Först » = d’abord, « till slut » = en fin.'
    },
    {
      id: 'm17-5', type: 'qcm',
      prompt: '___ hände något. (Soudain)',
      options: ['Plötsligt', 'Sedan', 'Först', 'Alltid'],
      answer: 0,
      speakText: 'Plötsligt hände något.',
      explain: '« Plötsligt » = soudain. « Hända » = se passer / arriver.'
    },
    {
      id: 'm17-6', type: 'qcm',
      prompt: 'Huset ___ byggdes 1900 är gammalt. (qui)',
      options: ['som', 'att', 'när', 'man'],
      answer: 0,
      speakText: 'Huset som byggdes 1900 är gammalt.',
      explain: '« Som » remplace « qui » (chose). « Byggdes » = a été construite (passé passif).'
    },
    {
      id: 'm17-7', type: 'qcm',
      prompt: 'Här ___ ett nytt hus. (construit-on)',
      options: ['byggs', 'bygger', 'bygg', 'byggde'],
      answer: 0,
      speakText: 'Här byggs ett nytt hus.',
      explain: 'Passif présent : « byggs » = est construit / on construit. « Bygga » → « byggs ».'
    },
    {
      id: 'm17-8', type: 'qcm',
      prompt: '___ vet aldrig. (On ne sait jamais)',
      options: ['Man', 'Jag', 'Du', 'Hon'],
      answer: 0,
      speakText: 'Man vet aldrig.',
      explain: '« Man vet aldrig » = on ne sait jamais. « Man » + verbe = l’impersonnel.'
    },
    {
      id: 'm17-9', type: 'match',
      prompt: 'Associe chaque expression du temps à sa traduction.',
      pairs: [
        ['först', 'd’abord'],
        ['sedan', 'ensuite / puis'],
        ['senare', 'plus tard'],
        ['till slut', 'en fin'],
        ['plötsligt', 'soudain'],
        ['samtidigt', 'en même temps']
      ]
    },
    {
      id: 'm17-10', type: 'match',
      prompt: 'Associe chaque mot à sa traduction.',
      pairs: [
        ['bygga', 'construire'],
        ['skriva', 'écrire'],
        ['översätta', 'traduire'],
        ['beskriva', 'décrire'],
        ['minne', 'souvenir'],
        ['plats', 'lieu / place']
      ]
    },
    {
      id: 'm17-11', type: 'match',
      prompt: 'Associe chaque phrase à sa traduction.',
      pairs: [
        ['Boken som jag läste var bra.', 'Le livre que j’ai lu était bon.'],
        ['Man kan parkera här.', 'On peut stationner ici.'],
        ['Maten lagas hemma.', 'La nourriture est cuisinée à la maison.'],
        ['Plötsligt började det regna.', 'Soudain, il a commencé à pleuvoir.'],
        ['Huset som byggdes 1900 är gammalt.', 'La maison qui a été construite en 1900 est ancienne.']
      ]
    },
    {
      id: 'm17-12', type: 'match',
      prompt: 'Associe chaque phrase de description à sa traduction.',
      pairs: [
        ['Det ligger nära stan.', 'C’est situé près de la ville.'],
        ['Det finns en park här.', 'Il y a un parc ici.'],
        ['Vyn är fantastisk.', 'La vue est fantastique.'],
        ['Det är en liten stad.', 'C’est une petite ville.'],
        ['Landsbygden är vacker.', 'La campagne est belle.']
      ]
    },
    {
      id: 'm17-13', type: 'fill',
      prompt: 'Boken ___ jag köpte var dyr. (que)',
      word: 'som',
      bank: ['som', 'att', 'när', 'man'],
      explain: '« Som » = que : « le livre que j’ai acheté ».'
    },
    {
      id: 'm17-14', type: 'fill',
      prompt: 'Här kan man ___ gratis. (stationner)',
      word: 'parkera',
      bank: ['parkera', 'köra', 'bygga', 'skriva'],
      explain: '« Parkera » = stationner / se garer. « Här kan man parkera gratis » = ici on peut stationner gratuitement.'
    },
    {
      id: 'm17-15', type: 'fill',
      prompt: '___ kom han hem. (Puis)',
      word: 'Sedan',
      bank: ['Sedan', 'Först', 'Till', 'Medan'],
      explain: '« Sedan » = ensuite / puis.'
    },
    {
      id: 'm17-16', type: 'fill',
      prompt: 'Maten ___ hemma. (est cuisinée)',
      word: 'lagas',
      bank: ['lagas', 'lagar', 'laga', 'lagade'],
      explain: 'Passif présent : laga → lagas. « Maten lagas hemma » = la nourriture est cuisinée à la maison.'
    },
    {
      id: 'm17-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Boken som jag läste var bra.',
      options: [
        'Le livre que j’ai lu était bon.',
        'Je lis le livre.',
        'Le livre est intéressant.',
        'J’ai écrit le livre.'
      ],
      answer: 0,
      explain: '« Boken som jag läste » = le livre que j’ai lu (som = que), « var bra » = était bon.'
    },
    {
      id: 'm17-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Man kan parkera här.',
      options: [
        'On peut stationner ici.',
        'Je peux garer ma voiture.',
        'Tu dois te garer là-bas.',
        'On ne peut pas passer ici.'
      ],
      answer: 0,
      explain: '« Man kan parkera här » = on peut stationner ici (man = on, kan = peut).'
    },
    {
      id: 'm17-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Plötsligt började det regna.',
      options: [
        'Soudain, il a commencé à pleuvoir.',
        'Il pleut tout le temps.',
        'Il va pleuvoir plus tard.',
        'Soudain, il a fait beau.'
      ],
      answer: 0,
      explain: '« Plötsligt » = soudain, « började det regna » = il a commencé à pleuvoir (börja = commencer).'
    },
    {
      id: 'm17-20', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Det byggs ett nytt hus här.',
      options: [
        'On construit un nouveau bâtiment ici.',
        'J’ai construit une maison.',
        'La maison est vieille.',
        'On achète une maison ici.'
      ],
      answer: 0,
      explain: 'Passif présent : « byggs » = est construit / on construit. « Ett nytt hus » = un nouveau bâtiment.'
    },
    {
      id: 'm17-21', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'sedan',
      explain: 'S-E-D-A-N : « sedan » (ensuite / puis).'
    },
    {
      id: 'm17-22', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'bygga',
      explain: 'B-Y-G-G-A : « bygga » (construire). Attention aux deux « g ».'
    },
    {
      id: 'm17-23', type: 'dictee',
      prompt: 'Écoute et écris le mot (9 lettres).',
      text: 'plötsligt',
      explain: 'P-L-Ö-T-S-L-I-G-T : « plötsligt » (soudain). Attention à « ö » et aux deux « l ».'
    },
    {
      id: 'm17-24', type: 'translate',
      fr: 'Le livre que j’ai lu était bon.',
      answer: 'Boken som jag läste var bra.',
      accept: ['Boken som jag läste var bra.'],
      speakText: 'Boken som jag läste var bra.',
      explain: '« Som » = que, « läste » = lu (passé de läsa), « var bra » = était bon.'
    },
    {
      id: 'm17-25', type: 'translate',
      fr: 'On peut se garer ici.',
      answer: 'Man kan parkera här.',
      accept: ['Man kan parkera här.'],
      speakText: 'Man kan parkera här.',
      explain: '« Man » = on, « kan » = peut, « parkera » = se garer / stationner.'
    },
    {
      id: 'm17-26', type: 'translate',
      fr: 'D’abord, nous avons pris le petit-déjeuner.',
      answer: 'Först åt vi frukost.',
      accept: ['Först åt vi frukost.'],
      speakText: 'Först åt vi frukost.',
      explain: '« Först » = d’abord, « åt » = mangé (passé de äta), « frukost » = petit-déjeuner.'
    },
    {
      id: 'm17-27', type: 'translate',
      fr: 'Soudain, il a commencé à pleuvoir.',
      answer: 'Plötsligt började det regna.',
      accept: ['Plötsligt började det regna.'],
      speakText: 'Plötsligt började det regna.',
      explain: '« Plötsligt » = soudain, « började » = a commencé (passé de börja), « det regna » = il pleut.'
    },
    {
      id: 'm17-28', type: 'translate',
      fr: 'La maison qui a été construite en 1900 est ancienne.',
      answer: 'Huset som byggdes 1900 är gammalt.',
      accept: ['Huset som byggdes 1900 är gammalt.'],
      speakText: 'Huset som byggdes 1900 är gammalt.',
      explain: '« Som » = qui, « byggdes » = a été construite (passé passif), « gammalt » = ancienne.'
    }
  ]
};
