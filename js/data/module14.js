/* ============================================================
   Module 14 — Ce qu'ils ont dit : rapport & météo  [A1/A2]
   ============================================================ */
window.Module14 = {
  id: '14',
  title: 'Ce qu’ils ont dit : rapport & météo',
  intro: 'Rapporter les paroles des autres sans les citer mot pour mot : « han säger att han är trött » (il dit qu’il est fatigué), « hon frågar om jag kommer » (elle demande si je viens). Et pour le temps qu’il fait : « det regnar », « det är soligt », « vilket väder är det ?». Le tout avec « att » + verbe en fin.',

  vocab: [
    { sv: 'väder', fr: 'temps, météo' },
    { sv: 'regn', fr: 'pluie' },
    { sv: 'sol', fr: 'soleil' },
    { sv: 'ett moln', fr: 'un nuage' },
    { sv: 'moln', fr: 'nuages (pluriel)' },
    { sv: 'vind', fr: 'vent' },
    { sv: 'att regna', fr: 'pleuvoir' },
    { sv: 'att skinna', fr: 'briller (le soleil)' },
    { sv: 'att blåsa', fr: 'souffler (le vent)' },
    { sv: 'soligt', fr: 'ensoleillé' },
    { sv: 'molnigt', fr: 'nuageux' },
    { sv: 'regnigt', fr: 'pluvieux' },
    { sv: 'blåsigt', fr: 'venteux' },
    { sv: 'varmt', fr: 'chaud' },
    { sv: 'kallt', fr: 'froid' },
    { sv: 'lagom', fr: 'comme il faut, suffisant' },
    { sv: 'att säga', fr: 'dire' },
    { sv: 'att berätta', fr: 'raconter' },
    { sv: 'att fråga', fr: 'demander' },
    { sv: 'att svara', fr: 'répondre' },
    { sv: 'att tycka', fr: 'trouver, penser (tycka om = aimer)' },
    { sv: 'att veta', fr: 'savoir' },
    { sv: 'att tro', fr: 'croire' },
    { sv: 'på landet', fr: 'à la campagne' },
    { sv: 'sommar', fr: 'été' },
    { sv: 'vinter', fr: 'hiver' }
  ],

  grammar: [
    {
      title: 'Rapporter avec « att » + verbe en fin',
      html: `
<p>Pour rapporter ce que quelqu’un a dit, on utilise <b>att</b> (que) suivi d’une proposition subordonnée : le verbe va <b>à la fin</b>. C’est la grande règle des subordonnées.</p>
<table class="vocab-table">
  <thead><tr><th>Citation directe</th><th>Discours rapporté</th></tr></thead>
  <tbody>
    <tr><td>„ Jag är trött. “</td><td>Han säger <b>att han är</b> trött.</td></tr>
    <tr><td>„ Jag bor i Malmö. “</td><td>Hon berättar <b>att hon bor</b> i Malmö.</td></tr>
    <tr><td>„ Vi gillar regn. “</td><td>De säger <b>att de gillar</b> regn.</td></tr>
    <tr><td>„ Vädret är fint. “</td><td>Adil säger <b>att vädret är</b> fint.</td></tr>
  </tbody>
</table>
<p>Attention aux pronoms : dans la citation, « jag » devient « han » ou « hon » dans le rapport. Et souvenez-vous : <b>verbe en fin</b> — « att han <b>är</b> trött », pas « att han är att trött » !</p>`
    },
    {
      title: 'Les verbes de déclaration',
      html: `
<p>Sept verbes très utiles pour rapporter la parole. Chacun a sa construction :</p>
<table class="vocab-table">
  <thead><tr><th>Verbe</th><th>Construction</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>säga</b> (dire)</td><td>säga att</td><td><i>Han säger att han kommer.</i></td></tr>
    <tr><td><b>berätta</b> (raconter)</td><td>berätta att (för+någon)</td><td><i>Hon berättar att hon är glad.</i></td></tr>
    <tr><td><b>fråga</b> (demander)</td><td>fråga om / vad / var…</td><td><i>De frågar om du kommer.</i></td></tr>
    <tr><td><b>svara</b> (répondre)</td><td>svara att</td><td><i>Jag svarar att jag vet.</i></td></tr>
    <tr><td><b>tycka</b> (trouver)</td><td>tycka att</td><td><i>Jag tycker att vädret är bra.</i></td></tr>
    <tr><td><b>veta</b> (savoir)</td><td>veta att</td><td><i>Vi vet att det regnar imorgon.</i></td></tr>
    <tr><td><b>tro</b> (croire)</td><td>tro att</td><td><i>Jag tror att han kommer.</i></td></tr>
  </tbody>
</table>
<p>« Tycka om » = aimer : <i>Jag tycker om regnigt väder</i> (J’aime le temps pluvieux). « Tror » = penser/croire : <i>Jag tror att…</i> (Je pense/crois que…).</p>`
    },
    {
      title: 'Les questions indirectes',
      html: `
<p>Pour rapporter une question, deux cas :</p>
<ul>
  <li><b>Question fermée</b> (oui/non) → <b>om</b> (si) : <i>„ Kommer du? “ → Han frågar <b>om</b> jag kommer.</i></li>
  <li><b>Question ouverte</b> (mot interrogatif) → on garde le mot interrogatif : <i>„ Var bor du? “ → Hon frågar <b>var</b> jag bor.</i></li>
</ul>
<p>Les mots interrogatifs : <b>vad</b> (que), <b>vem</b> (qui), <b>var</b> (où), <b>vart</b> (où →), <b>hur</b> (comment), <b>när</b> (quand), <b>varför</b> (pourquoi). Et le verbe va toujours <b>en fin</b> :</p>
<ul>
  <li><i>Han frågar <b>vad</b> du <b>heter</b>.</i> — Il demande comment tu t’appelles.</li>
  <li><i>De frågar <b>när</b> kursen <b>börjar</b>.</i> — Ils demandent quand le cours commence.</li>
  <li><i>Jag undrar <b>varför</b> hon <b>aldrig ringer</b>.</i> — Je me demande pourquoi elle ne téléphone jamais.</li>
</ul>
<p>« Undra » = se demander : très pratique pour introduire une question indirecte sans « fråga ».</p>`
    },
    {
      title: 'Le temps qu’il fait',
      html: `
<p>Pour parler du temps, le suédois utilise « det » (il) + un verbe, ou « det är » + un adjectif :</p>
<table class="vocab-table">
  <thead><tr><th>Avec « det » + verbe</th><th>Avec « det är » + adjectif</th></tr></thead>
  <tbody>
    <tr><td><b>Det regnar.</b> (Il pleut.)</td><td><b>Det är soligt.</b> (Il fait soleil.)</td></tr>
    <tr><td><b>Det skiner.</b> (Il brille / il fait soleil.)</td><td><b>Det är molnigt.</b> (Il fait nuageux.)</td></tr>
    <tr><td><b>Det blåser.</b> (Il y a du vent.)</td><td><b>Det är regnigt.</b> (Il fait pluvieux.)</td></tr>
    <tr><td><b>Det snöar.</b> (Il neige.)</td><td><b>Det är blåsig.</b> (Il fait venteux.)</td></tr>
  </tbody>
</table>
<p>Pour demander : <b>Vilket väder är det?</b> (Quel temps fait-il ?) ou <b>Hur är vädret?</b> (Comment est le temps ?). Réponse : <i>Det är varmt i dag</i> (Il fait chaud aujourd’hui), <i>Det är kallt</i> (Il fait froid), <i>Det är lagom</i> (Il fait comme il faut).</p>`
    },
    {
      title: 'Les saisons et le temps',
      html: `
<p>Pour situer une action dans une saison, deux forms :</p>
<ul>
  <li><b>på + saison + -en</b> (chaque année, en général) : <i>På sommaren är det varmt.</i> (En été, il fait chaud.) — <i>På vintern regnar det mycket.</i></li>
  <li><b>i + sommar / i vintras / i höstas</b> (cette année, précise) : <i>I sommar ska vi åka till landet.</i> (Cet été, nous allons à la campagne.) — <i>I vintras var det mycket snö.</i></li>
</ul>
<p>Vocabulaire des saisons : <b>våren</b> (le printemps), <b>sommaren</b> (l’été), <b>hösten</b> (l’automne), <b>vintern</b> (l’hiver). Et pour la campagne : <b>på landet</b> (à la campagne) — <i>På landet är luften frisk.</i> (À la campagne, l’air est bon.)</p>`
    },
    {
      title: 'Rapporter au passé (initiation)',
      html: `
<p>Quand le verbe principal est au passé (<b>sade</b>, <b>frågade</b>, <b>tyckte</b>), la subordonnée prend souvent le passé aussi — mais à ce niveau, on peut garder le présent pour une vérité générale.</p>
<ul>
  <li><i>Han <b>sade</b> att han <b>var</b> trött.</i> — Il a dit qu’il était fatigué. (accord classique)</li>
  <li><i>Hon <b>frågade</b> om jag <b>kommer</b>.</i> — Elle a demandé si je viens. (action encore vraie)</li>
  <li><i>De <b>tyckte</b> att vädret <b>var</b> bra.</i> — Ils ont trouvé que le temps était bon.</li>
</ul>
<p>À ce niveau, l’important est de reconnaître la structure : verbe principal au passé + « att » + subordonnée avec le verbe en fin. Le reste viendra avec la pratique.</p>`
    }
  ],

  exercises: [
    {
      id: 'm14-1', type: 'qcm',
      prompt: 'Han säger att han ___ trött.',
      options: ['är', 'var', 'varit', 'blir'],
      answer: 0,
      speakText: 'Han säger att han är trött.',
      explain: 'Subordonnée : verbe en fin. « att han är trött » = qu’il est fatigué.'
    },
    {
      id: 'm14-2', type: 'qcm',
      prompt: 'Hon berättar att hon ___ i Malmö.',
      options: ['bor', 'att bor', 'bo', 'boda'],
      answer: 0,
      speakText: 'Hon berättar att hon bor i Malmö.',
      explain: '« Berätta att » + subordonnée : verbe en fin, pas de second « att ».'
    },
    {
      id: 'm14-3', type: 'qcm',
      prompt: 'Han frågar ___ du heter.',
      options: ['vad', 'att', 'om', 'var'],
      answer: 0,
      speakText: 'Han frågar vad du heter.',
      explain: 'Question ouverte avec « vad » (que/comment) : « Han frågar vad du heter » (Il demande comment tu t’appelles).'
    },
    {
      id: 'm14-4', type: 'qcm',
      prompt: '„ Kommer du? “ → Han frågar ___ du kommer.',
      options: ['om', 'att', 'om att', 'att att'],
      answer: 0,
      speakText: 'Han frågar om du kommer.',
      explain: 'Question fermée (oui/non) → « om » (si) : « Han frågar om du kommer » (Il demande si tu viens).'
    },
    {
      id: 'm14-5', type: 'qcm',
      prompt: 'Det ___ soligt i dag – ta med solkrämen!',
      options: ['är', 'blir', 'regnar', 'blåser'],
      answer: 0,
      speakText: 'Det är soligt i dag.',
      explain: '« Det är + adjectif » pour décrire le temps : « soligt » (ensoleillé).'
    },
    {
      id: 'm14-6', type: 'qcm',
      prompt: 'Vilket väder är det? – Det är ___ idag.',
      options: ['molnigt', 'moln', 'molnig', 'ett moln'],
      answer: 0,
      speakText: 'Det är molnigt idag.',
      explain: 'Adjectif de météo : « molnigt » (nuageux). « Moln » = nuages (nom).'
    },
    {
      id: 'm14-7', type: 'qcm',
      prompt: 'Det ___ starkt i dag – håll fast hatten!',
      options: ['blåser', 'blåsa', 'blåste', 'blivit'],
      answer: 0,
      speakText: 'Det blåser starkt i dag.',
      explain: '« Det blåser » = il y a du vent (le vent souffle). Verbe à la 3e personne du présent.'
    },
    {
      id: 'm14-8', type: 'qcm',
      prompt: 'Jag tror att han ___ imorgon.',
      options: ['kommer', 'komma', 'kom', 'att komma'],
      answer: 0,
      speakText: 'Jag tror att han kommer imorgon.',
      explain: '« Tro att » + subordonnée : verbe en fin. « Kommer » = vient (présent).'
    },
    {
      id: 'm14-9', type: 'match',
      prompt: 'Associe chaque verbe de déclaration à sa traduction.',
      pairs: [
        ['att säga', 'dire'],
        ['att berätta', 'raconter'],
        ['att fråga', 'demander'],
        ['att svara', 'répondre'],
        ['att tycka', 'trouver, penser'],
        ['att veta', 'savoir']
      ]
    },
    {
      id: 'm14-10', type: 'match',
      prompt: 'Associe chaque mot de météo à sa traduction.',
      pairs: [
        ['regn', 'pluie'],
        ['sol', 'soleil'],
        ['ett moln', 'un nuage'],
        ['vind', 'vent'],
        ['att regna', 'pleuvoir'],
        ['att blåsa', 'souffler (le vent)']
      ]
    },
    {
      id: 'm14-11', type: 'match',
      prompt: 'Associe chaque adjectif de météo à sa traduction.',
      pairs: [
        ['soligt', 'ensoleillé'],
        ['molnigt', 'nuageux'],
        ['regnigt', 'pluvieux'],
        ['blåsigt', 'venteux'],
        ['varmt', 'chaud'],
        ['kallt', 'froid']
      ]
    },
    {
      id: 'm14-12', type: 'match',
      prompt: 'Associe chaque mot interrogatif à sa traduction.',
      pairs: [
        ['vad', 'que, quoi'],
        ['vem', 'qui'],
        ['var', 'où (position)'],
        ['hur', 'comment'],
        ['när', 'quand'],
        ['varför', 'pourquoi']
      ]
    },
    {
      id: 'm14-13', type: 'fill',
      prompt: 'Han säger att han ___ (être) trött.',
      word: 'är',
      bank: ['är', 'var', 'varit', 'blir'],
      explain: 'Subordonnée au présent : « att han är trött » (qu’il est fatigué).'
    },
    {
      id: 'm14-14', type: 'fill',
      prompt: 'Hon frågar ___ jag kommer på helgen.',
      word: 'om',
      bank: ['om', 'att', 'vad', 'när'],
      explain: 'Question fermée (si) → « om » : « Hon frågar om jag kommer » (Elle demande si je viens).'
    },
    {
      id: 'm14-15', type: 'fill',
      prompt: 'Det är ___ (pluvieux) i dag – ta med paraplyet.',
      word: 'regnigt',
      bank: ['regnigt', 'soligt', 'molnigt', 'blåsigt'],
      explain: '« Regnigt » = pluvieux. Le paraply (parapluie) donne l’indice !'
    },
    {
      id: 'm14-16', type: 'fill',
      prompt: 'På ___ (été) går jag och simmar ofta.',
      word: 'sommaren',
      bank: ['sommaren', 'sommar', 'i sommar', 'somrar'],
      explain: '« På sommaren » = en été (généralité). « I sommar » = cet été (année précise).'
    },
    {
      id: 'm14-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Enligt Anna är det soligt i dag.',
      options: ['Selon Anna, il fait soleil aujourd’hui.', 'Selon Anna, il pleut aujourd’hui.', 'Selon Anna, il fait froid aujourd’hui.', 'Selon Anna, il y a du vent aujourd’hui.'],
      answer: 0,
      explain: '« Soligt » = ensoleillé. « Enligt Anna » = selon Anna.'
    },
    {
      id: 'm14-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Han säger att han aldrig gillar regnigt väder.',
      options: ['Il dit qu’il n’aime jamais le temps pluvieux.', 'Il dit qu’il aime le temps pluvieux.', 'Il demande s’il pluvera.', 'Il répond qu’il fait beau.'],
      answer: 0,
      explain: '« Aldrig » = jamais. « Regnigt väder » = temps pluvieux.'
    },
    {
      id: 'm14-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Hon frågar om vi kommer på helgen.',
      options: ['Elle demande si nous venons ce week-end.', 'Elle dit que nous venons ce week-end.', 'Elle demande quand nous partons.', 'Elle répond qu’elle vient.'],
      answer: 0,
      explain: '« Frågar om » = demande si (question indirecte fermée).'
    },
    {
      id: 'm14-20', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'I vintras är det ofta kallt på landet.',
      options: ['L’hiver, il fait souvent froid à la campagne.', 'L’été, il fait souvent chaud à la campagne.', 'L’hiver, il pleut souvent à la ville.', 'L’été, il fait souvent froid à la ville.'],
      answer: 0,
      explain: '« I vintras » = cet hiver (ou l’hiver dernier). « På landet » = à la campagne.'
    },
    {
      id: 'm14-21', type: 'dictee',
      prompt: 'Écoute et écris le mot : « molnigt » (7 lettres).',
      text: 'molnigt',
      explain: 'M-O-L-N-I-G-T : « molnigt » (nuageux).'
    },
    {
      id: 'm14-22', type: 'dictee',
      prompt: 'Écoute et écris le verbe : « berätta » (7 lettres).',
      text: 'berätta',
      explain: 'B-E-R-T-T-A : « berätta » (raconter). Attention au « a » avec tréma : ä.'
    },
    {
      id: 'm14-23', type: 'dictee',
      prompt: 'Écoute et écris la phrase complète.',
      text: 'Det regnar mycket i höst.',
      explain: '« Det regnar mycket i höst. » (Il pleut beaucoup cet automne.)'
    },
    {
      id: 'm14-24', type: 'translate',
      fr: 'Il dit qu’il est fatigué.',
      answer: 'Han säger att han är trött.',
      accept: ['Han säger att han är trött.'],
      speakText: 'Han säger att han är trött.',
      explain: '« Säga att » + subordonnée : verbe en fin. « Han är trött » = il est fatigué.'
    },
    {
      id: 'm14-25', type: 'translate',
      fr: 'Elle demande où tu habites.',
      answer: 'Hon frågar var du bor.',
      accept: ['Hon frågar var du bor.'],
      speakText: 'Hon frågar var du bor.',
      explain: 'Question ouverte : « var » (où) + subordonnée, verbe en fin.'
    },
    {
      id: 'm14-26', type: 'translate',
      fr: 'Il fait beau aujourd’hui.',
      answer: 'Det är soligt i dag.',
      accept: ['Det är soligt i dag.', 'Det är fint väder i dag.'],
      speakText: 'Det är soligt i dag.',
      explain: '« Det är soligt » (il fait soleil) ou « Det är fint väder » (il fait beau).'
    },
    {
      id: 'm14-27', type: 'translate',
      fr: 'Nous allons à la campagne cet été.',
      answer: 'Vi åker till landet i sommar.',
      accept: ['Vi åker till landet i sommar.'],
      speakText: 'Vi åker till landet i sommar.',
      explain: '« Till landet » = à la campagne. « I sommar » = cet été (année précise).'
    }
  ]
};