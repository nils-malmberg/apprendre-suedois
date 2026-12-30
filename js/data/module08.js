/* ============================================================
   Module 8 — Le passé : har + supinum  [Rivstart Kapitel 8]
   ============================================================ */
window.Module08 = {
  id: '8',
  title: 'Le passé : har + supinum',
  intro: 'Raconter ce qu’on a déjà fait : « Jag har varit i Paris » (j’ai été / j’ai séjourné à Paris). Le chapitre 8, c’est LE temps du passé suédois : « har » + un forme spéciale appelée le <b>supinum</b>. Bonne nouvelle : cette forme est identique pour toutes les personnes !',

  vocab: [
    { sv: 'någonsin', fr: 'jamais (dans une question), déjà' },
    { sv: 'någon gång', fr: 'une fois, quelque part (un jour)' },
    { sv: 'förr', fr: 'autrefois, dans le temps' },
    { sv: 'en gång', fr: 'une fois, un jour' },
    { sv: 'igår', fr: 'hier' },
    { sv: 'redan', fr: 'déjà' },
    { sv: 'precis', fr: 'à l’instant, juste' },
    { sv: 'nyss', fr: 'à l’instant (il y a quelques secondes)' },
    { sv: 'aldrig', fr: 'ne … jamais' },
    { sv: 'alltid', fr: 'toujours' },
    { sv: 'ofta', fr: 'souvent' },
    { sv: 'ibland', fr: 'parfois, quelquefois' },
    { sv: 'sällan', fr: 'peu (de fois), rarement' },
    { sv: 'att resa', fr: 'voyager (reser : rest, rest)' },
    { sv: 'att bo', fr: 'habiter, vivre (bor, bott)' },
    { sv: 'att jobba', fr: 'travailler (jobbar, jobbat)' },
    { sv: 'att se', fr: 'voir, regarder (ser, sett)' },
    { sv: 'att äta', fr: 'manger (äter, ätit)' },
    { sv: 'att dricka', fr: 'boire (dricker, druckit)' },
    { sv: 'att vara', fr: 'être (är, varit)' },
    { sv: 'att göra', fr: 'faire (gör, gjort)' },
    { sv: 'att gå', fr: 'aller, marcher (går, gått)' },
    { sv: 'att sova', fr: 'dormir (sover, sovit)' },
    { sv: 'att städa', fr: 'nettoyer (städar, städat)' },
    { sv: 'att läsa', fr: 'lire (läser, läst)' },
    { sv: 'att skriva', fr: 'écrire (skriver, skrivit)' }
  ],

  grammar: [
    {
      title: 'Le supinum : verbes faibles vs verbes forts',
      html: `
<p>Le passé suédois se forme avec <b>har</b> + le <b>supinum</b>, une forme verbale spéciale. Il y a deux familles de verbes :</p>
<table class="vocab-table">
  <thead><tr><th>Type</th><th>Formation</th><th>Exemples</th></tr></thead>
  <tbody>
    <tr><td><b>Verbes faibles</b> (majorité)</td><td>radical + <b>-t</b></td><td>jobba → <b>jobbat</b>, städa → <b>städat</b>, lyssna → <b>lyssnat</b></td></tr>
    <tr><td><b>Verbes forts</b> (voyelle change)</td><td>voyelle change + <b>-t</b></td><td>äta → <b>ätit</b>, dricka → <b>druckit</b>, skriva → <b>skrivit</b>, ta → <b>tagit</b></td></tr>
  </tbody>
</table>
<p>Les plus utiles à connaître par cœur :</p>
<table class="vocab-table">
  <thead><tr><th>Infinitif</th><th>Présent</th><th>Supinum</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>att vara</td><td>är</td><td><b>varit</b></td><td>être</td></tr>
    <tr><td>att ha</td><td>har</td><td><b>haft</b></td><td>avoir</td></tr>
    <tr><td>att bo</td><td>bor</td><td><b>bott</b></td><td>habiter</td></tr>
    <tr><td>att sova</td><td>sover</td><td><b>sovit</b></td><td>dormir</td></tr>
    <tr><td>att äta</td><td>äter</td><td><b>ätit</b></td><td>manger</td></tr>
    <tr><td>att dricka</td><td>dricker</td><td><b>druckit</b></td><td>boire</td></tr>
    <tr><td>att se</td><td>ser</td><td><b>sett</b></td><td>voir</td></tr>
    <tr><td>att göra</td><td>gör</td><td><b>gjort</b></td><td>faire</td></tr>
    <tr><td>att gå</td><td>går</td><td><b>gått</b></td><td>aller, marcher</td></tr>
    <tr><td>att få</td><td>får</td><td><b>fått</b></td><td>recevoir, obtenir</td></tr>
    <tr><td>att bli</td><td>blir</td><td><b>blivit</b></td><td>devenir</td></tr>
    <tr><td>att tycka</td><td>tycker</td><td><b>tyckt</b></td><td>trouver (que…)</td></tr>
    <tr><td>att komma</td><td>kommer</td><td><b>kommit</b></td><td>venir</td></tr>
    <tr><td>att ta</td><td>tar</td><td><b>tagit</b></td><td>prendre</td></tr>
  </tbody>
</table>
<p>Les verbes faibles sont faciles : <b>jobba → jobbat</b>, <b>städa → städat</b>, <b>lyssna → lyssnat</b>, <b>laga → lagat</b>. Ce sont les verbes forts (vara, bo, äta, se, göra…) qu’il faut apprendre par cœur !</p>`
    },    {
      title: '« har » + supinum : la même forme pour tous',
      html: `
<p>Le passé se construit avec <b>har</b> (conjugué) + le <b>supinum</b>. Et la grande nouvelle : le supinum ne change <b>jamais</b> selon la personne !</p>
<table class="vocab-table">
  <thead><tr><th>Pronom</th><th>Auxiliaire</th><th>Supinum</th></tr></thead>
  <tbody>
    <tr><td>jag</td><td rowspan="6"><b>har</b></td><td rowspan="6"><b>jobbat</b></td></tr>
    <tr><td>du</td></tr>
    <tr><td>han / hon / det</td></tr>
    <tr><td>vi</td></tr>
    <tr><td>ni</td></tr>
    <tr><td>de</td></tr>
  </tbody>
</table>
<p>Donc : <i>Jag <b>har jobbat</b>. Du har jobbat. Hon har jobbat…</i> (J’ai travaillé, tu as travaillé, elle a travaillé…) — le verbe « jobbat » ne bouge pas !</p>
<p>Exemples : <i>Vi har <b>sett</b> en film.</i> (On a vu un film.) / <i>De har <b>varit</b> i Sverige.</i> (Ils ont été en Suède.) / <i>Jag har <b>ätit</b> frukost.</i> (J’ai pris le petit-déjeuner.)</p>
<p>Ne confonds pas avec le français : « har » ici = « have/has » (avoir), pas « är » (être). On dit <b>har</b> + supinum, jamais « är » + supinum.</p>`
    },
    {
      title: 'La négation : har inte / har aldrig',
      html: `
<p><b>inte</b> se place <b>après l’auxiliaire</b> « har » et <b>avant</b> le supinum :</p>
<ul>
  <li><i>Jag har <b>inte</b> ätit frukost.</i> (Je n’ai pas pris le petit-déjeuner.)</li>
  <li><i>Vi har <b>inte</b> bott i Malmö.</i> (Nous n’avons pas habité à Malmö.)</li>
</ul>
<p>Avec <b>aldrig</b> (jamais), qui remplace « inte » : <i>Jag har <b>aldrig</b> druckit kaffe.</i> (Je n’ai jamais bu de café.) — « aldrig » se place à la même place que « inte ».</p>
<p>Question : « har » passe en tête : <i>Har du varit i Norge?</i> (As-tu été en Norvège ?)</p>`
    },
    {
      title: 'Parler de ses expériences : « Har du någonsin…?»',
      html: `
<p>Pour parler de ses expériences de vie, on utilise <b>någonsin</b> (déjà / jamais) dans les questions et <b>aldrig</b> (jamais) dans les réponses négatives :</p>
<ul>
  <li><i>Har du <b>någonsin</b> ätit sushi?</i> (As-tu déjà mangé des sushis ?)</li>
  <li><i>Ja, det har jag.</i> (Oui, c'est le cas.) / <i>Nej, det har jag aldrig.</i> (Non, je n'en ai jamais mangé.)</li>
  <li><i>Jag har <b>aldrig</b> varit i Asien.</i> (Je ne suis jamais allé en Asie.)</li>
  <li><i>Har du varit i Sverige <b>någon gång</b>?</i> (As-tu déjà été en Suède ?)</li>
</ul>
<p>« Någon gång » = « une fois / un jour » : <i>Har du åkt tåg någon gång?</i> (As-tu déjà pris le train ?)</p>
<p>Réponses utiles : <i>Ja, det har jag!</i> / <i>Nej, det har jag aldrig gjort.</i> (Non, je ne l'ai jamais fait.) / <i>Jag har bott där i tre år.</i> (J'y ai habité trois ans.)</p>`
    },
    {
      title: 'Les marqueurs de temps : nyss, precis, redan…',
      html: `
<p>Ces petits mots situent l'action dans le passé. Ils se placent <b>après</b> « har » (ou après « inte ») :</p>
<table class="vocab-table">
  <thead><tr><th>Mot</th><th>Français</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>nyss</b></td><td>à l’instant (il y a quelques secondes)</td><td><i>Hon har <b>nyss</b> ringt.</i> (Elle vient de téléphone.)</td></tr>
    <tr><td><b>precis</b></td><td>à l’instant, juste</td><td><i>Jag har <b>precis</b> ätit.</i> (Je viens de manger.)</td></tr>
    <tr><td><b>redan</b></td><td>déjà</td><td><i>Vi har <b>redan</b> sett filmen.</i> (Nous avons déjà vu le film.)</td></tr>
    <tr><td><b>igår</b></td><td>hier</td><td><i>Jag har <b>igår</b> jobbat.</i> (J’ai travaillé hier.)</td></tr>
    <tr><td><b>förr</b></td><td>autrefois</td><td><i><b>Förr</b> bodde jag i Malmö.</i> (Autrefois, j’habitais à Malmö.)</td></tr>
  </tbody>
</table>
<p>Et les adverbes de fréquence : <b>alltid</b> (toujours), <b>ofta</b> (souvent), <b>ibland</b> (parfois), <b>sällan</b> (peu), <b>aldrig</b> (jamais) — même place qu’« inte » : <i>Jag har <b>ofta</b> glömt nycklarna.</i> (J’ai souvent oublié les clés.)</p>`
    },
    {
      title: 'Le passé simple : var, hade, gick… ( initiation )',
      html: `
<p>En plus de « har + supinum », le suédois garde un <b>passé simple</b> (fortidan), surtout à l’écrit et dans quelques expressions figées. Trois verbes sont indispensables :</p>
<table class="vocab-table">
  <thead><tr><th>Infinitif</th><th>Passé simple</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>att <b>vara</b></td><td><b>var</b></td><td>étais, a été (j’étais malade = jag var sjuk)</td></tr>
    <tr><td>att <b>ha</b></td><td><b>hade</b></td><td>avais, a eu</td></tr>
    <tr><td>att <b>gå</b></td><td><b>gick</b></td><td>allais, est allé / a marché</td></tr>
  </tbody>
</table>
<p>Conjugaison complète de « var » : jag <b>var</b>, du <b>var</b>, han/hon <b>var</b>, vi <b>var</b>, ni <b>var</b>, de <b>var</b> — la même forme pour tout le monde, comme le supinum ! « hade » aussi : jag hade, du hade…</p>
<p>Exemples : <i><b>Var</b> du hemma i morse?</i> (Étais-tu chez toi ce matin ?) / <i>Vi <b>hade</b> roligt på festen.</i> (Nous nous sommes amusés à la fête.) / <i>Han <b>gick</b> till affären.</i> (Il est allé au magasin.)</p>
<p>À l’oral courant, on utilise souvent « har + supinum » à la place ; le passé simple sert surtout aux expressions : <i>Det <b>var</b> så kul!</i> (C’était tellement amusant !) / <i>Tidigare <b>var</b> det billigare.</i> (Auparavant, c’était moins cher.) — retiens surtout <b>var</b> et <b>hade</b> pour l’instant !</p>`
    }
  ],
  exercises: [
    {
      id: 'm08-1', type: 'qcm',
      prompt: 'Quel est le supinum du verbe « att bo » (habiter) ?',
      options: ['bor', 'bott', 'boade', 'borat'],
      answer: 1,
      explain: '« bo » est un verbe fort : bo → bott (comme se → sett, äta → ätit). On dit « Jag har bott i Malmö » (j’ai habité à Malmö).'
    },
    {
      id: 'm08-2', type: 'qcm',
      prompt: 'Complète : « Vi har ___ i Sverige. » (vara)',
      options: ['var', 'va', 'varit', 'vart'],
      answer: 2,
      explain: 'Le supinum de « vara » est « varit ». « var » est le passé simple (j’étais) : « Vi var i Sverige » = nous étions en Suède.'
    },
    {
      id: 'm08-3', type: 'qcm',
      prompt: 'Choisis la traduction correcte : « Elle a mangé. »',
      options: ['Hon har ätit.', 'Hon är ätit.', 'Hon har äta.', 'Hon är äta.'],
      answer: 0,
      explain: 'Passé = auxiliaire « har » (pas « är » !) + supinum « ätit ». « Hon har ätit » = elle a mangé.'
    },
    {
      id: 'm08-4', type: 'qcm',
      prompt: 'Quel est le supinum du verbe « att se » (voir) ?',
      options: ['ser', 'såg', 'sett', 'set'],
      answer: 2,
      explain: 'se → sett (verbe fort). « Jag har sett filmen » (j’ai vu le film). « såg » est le passé simple.'
    },
    {
      id: 'm08-5', type: 'qcm',
      prompt: 'Complète la question : « Har du ___ filmen? » (se)',
      options: ['sett', 'såg', 'ser', 'setts'],
      answer: 0,
      explain: 'Après « har », c’est le supinum : « Har du sett filmen ? » (As-tu vu le film ?). Le verbe « har » passe en tête dans les questions.'
    },
    {
      id: 'm08-6', type: 'qcm',
      prompt: 'Mets la phrase à la forme négative : « Jag har jobbat. »',
      options: ['Jag inte har jobbat.', 'Jag har jobbat inte.', 'Jag har jobbat.', 'Jag har inte jobbat.'],
      answer: 3,
      explain: '« inte » se place APRÈS l’auxiliaire « har » et AVANT le supinum : « Jag har inte jobbat » (je n’ai pas travaillé).'
    },
    {
      id: 'm08-7', type: 'qcm',
      prompt: 'Que signifie « nyss » ?',
      options: ['jamais', 'toujours', 'à l\'instant (il y a quelques secondes)', 'déjà'],
      answer: 2,
      explain: '« nyss » = à l\'instant, il y a quelques secondes : « Han har nyss ringt » (il vient de téléphoner). « redan » = déjà.'
    },
    {
      id: 'm08-8', type: 'qcm',
      prompt: 'Complète avec le passé simple : « Vi ___ på bio i morse. » (gå)',
      options: ['gå', 'gick', 'gått', 'går'],
      answer: 1,
      explain: 'Le passé simple de « gå » est « gick » : « Vi gick på bio » (nous sommes allés au cinéma). Le supinum serait « gått » (har gått).'
    },
    {
      id: 'm08-9', type: 'match',
      prompt: 'Relie chaque verbe à son supinum.',
      pairs: [
        ['bo', 'bott'],
        ['äta', 'ätit'],
        ['se', 'sett'],
        ['göra', 'gjort'],
        ['vara', 'varit'],
        ['få', 'fått']
      ]
    },
    {
      id: 'm08-10', type: 'match',
      prompt: 'Relie chaque adverbe français à son équivalent suédois.',
      pairs: [
        ['aldrig', 'jamais'],
        ['alltid', 'toujours'],
        ['ofta', 'souvent'],
        ['ibland', 'parfois'],
        ['redan', 'déjà'],
        ['sällan', 'rarement']
      ]
    },
    {
      id: 'm08-11', type: 'match',
      prompt: 'Relie chaque forme du passé simple à sa traduction.',
      pairs: [
        ['jag var', 'j\'étais'],
        ['du hade', 'tu avais'],
        ['vi gick', 'nous sommes allés'],
        ['hon var', 'elle était'],
        ['de hade', 'ils avaient']
      ]
    },
    {
      id: 'm08-12', type: 'match',
      prompt: 'Relie chaque expression à son sens.',
      pairs: [
        ['någonsin', 'jamais (dans une question)'],
        ['någon gång', 'une fois, un jour'],
        ['nyss', 'à l\'instant'],
        ['precis', 'juste, à l\'instant'],
        ['aldrig', 'ne … jamais'],
        ['redan', 'déjà']
      ]
    },
    {
      id: 'm08-13', type: 'fill',
      prompt: 'Complète : « Jag har ___ (bo) i Lund i tre år. »',
      word: 'bott',
      bank: ['bott', 'bor', 'boade', 'borat'],
      explain: '« bo » est un verbe fort → supinum « bott ». « Jag har bott » (j\'ai habité). « boade » n\'existe pas en suédois !'
    },
    {
      id: 'm08-14', type: 'fill',
      prompt: 'Complète : « Har du ___ (se) på tv ikväll? »',
      word: 'sett',
      bank: ['sett', 'ser', 'såg', 'set'],
      explain: 'Après « har », le supinum : « Har du sett ? » (As-tu vu ?). « såg » est le passé simple, « ser » le présent.'
    },
    {
      id: 'm08-15', type: 'fill',
      prompt: 'Complète : « Vi har ___ (äta) lunch redan. »',
      word: 'ätit',
      bank: ['ätit', 'äter', 'åt', 'ätat'],
      explain: '« äta » → supinum « ätit » : « Vi har ätit lunch » (nous avons déjeuné). « redan » (déjà) se place après « har ».'
    },
    {
      id: 'm08-16', type: 'fill',
      prompt: 'Complète : « Hon har ___ (göra) sina läxor. »',
      word: 'gjort',
      bank: ['gjort', 'gör', 'gjorde', 'gjord'],
      explain: '« göra » → supinum « gjort » : « Hon har gjort läxorna » (elle a fait ses devoirs). « gjorde » est le passé simple.'
    },
    {
      id: 'm08-17', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Jag har aldrig varit i Norge.',
      options: [
        'Jag har aldrig varit i Norge.',
        'Jag har aldrig varit i Sverige.',
        'Jag har alltid varit i Norge.',
        'Jag har aldrig varit i Danmark.'
      ],
      answer: 0,
      explain: '« aldrig » (jamais) + supinum « varit » : « Jag har aldrig varit i Norge » (je ne suis jamais allé en Norvège).'
    },
    {
      id: 'm08-18', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Har du druckit kaffe i dag?',
      options: [
        'Har du druckit te i dag?',
        'Har du druckit kaffe igår?',
        'Har du druckit kaffe i dag?',
        'Har du druckit mjölk i dag?'
      ],
      answer: 2,
      explain: '« Har du druckit kaffe i dag ? » (As-tu bu du café aujourd\'hui ?) — « i dag » = aujourd\'hui, « i morse » = ce matin.'
    },
    {
      id: 'm08-19', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Vi har bott i Lund i fem år.',
      options: [
        'Vi har bott i Lund i fem år.',
        'Vi har bott i Malmö i fem år.',
        'Vi har bott i Lund i fem månader.',
        'Vi bodde i Lund i fem år.'
      ],
      answer: 0,
      explain: '« Vi har bott i Lund i fem år » (nous avons habité à Lund pendant cinq ans) — le passé composé « har bott » est la forme la plus courante à l\'oral.'
    },
    {
      id: 'm08-20', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Han har precis ringt till dig.',
      options: [
        'Han har precis ringt till mig.',
        'Han har redan ringt till dig.',
        'Han har precis ringt till mig.',
        'Han har precis ringt till dig.'
      ],
      answer: 3,
      explain: '« Han har precis ringt till dig » (il vient de t\'appeler). « precis » = à l\'instant, « till dig » = à toi.'
    },
    {
      id: 'm08-21', type: 'dictee',
      prompt: 'Écoute et écris le mot : « aldrig » (6 lettres).',
      text: 'aldrig',
      explain: 'A-L-D-R-I-G — « aldrig » (jamais). Attention : « al-drig », le g se prononce comme un y molle. À ne pas confondre avec « alltid » (toujours).'
    },
    {
      id: 'm08-22', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Jag har aldrig varit där. » (5 mots)',
      text: 'Jag har aldrig varit där.',
      accept: ['Jag har aldrig varit dar.'],
      explain: '« Jag har aldrig varit där » (je n\'y suis jamais allé). « aldrig » (jamais) se place après « har », devant le supinum « varit ».'
    },
    {
      id: 'm08-23', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Vi har bott i Sverige. » (5 mots)',
      text: 'Vi har bott i Sverige.',
      accept: ['Vi har bott i Sverige'],
      explain: '« Vi har bott i Sverige » (nous avons habité en Suède). « bott » = supinum de « bo » (habiter), « i Sverige » = en Suède (pays, pas d\'article).'
    },
    {
      id: 'm08-24', type: 'translate',
      fr: 'J’ai mangé un apple.',
      answer: 'Jag har ätit ett äpple.',
      accept: ['Jag har ätit ett äpple'],
      speakText: 'Jag har ätit ett äpple.',
      explain: '« har » + supinum « ätit » (de äta). « ett äpple » (en-ord) → « ett äpple ».'
    },
    {
      id: 'm08-25', type: 'translate',
      fr: 'Elle n’a jamais bu de thé.',
      answer: 'Hon har aldrig druckit te.',
      accept: ['Hon har aldrig druckit te'],
      speakText: 'Hon har aldrig druckit te.',
      explain: '« aldrig » (jamais) remplace « inte » et se place après « har », devant le supinum « druckit » (dricka → druckit).'
    },
    {
      id: 'm08-26', type: 'translate',
      fr: 'As-tu déjà été en Suède ?',
      answer: 'Har du varit i Sverige någon gång?',
      accept: ['Har du varit i Sverige?', 'Har du någonsin varit i Sverige?'],
      speakText: 'Har du varit i Sverige någon gång?',
      explain: 'Question : « har » en tête. « varit » = supinum de vara. « någon gång » = déjà / un jour (équivalent de « någonsin »).'
    },
    {
      id: 'm08-27', type: 'translate',
      fr: 'Nous avons travaillé toute la journée.',
      answer: 'Vi har jobbat hela dagen.',
      accept: ['Vi har jobbat hela dagen'],
      speakText: 'Vi har jobbat hela dagen.',
      explain: '« jobba » est un verbe faible → supinum « jobbat » (radical + -t). « hela dagen » = toute la journée.'
    }
  ]
};
