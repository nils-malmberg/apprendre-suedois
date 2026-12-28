/* ============================================================
   Module 8 — Le passé
   ============================================================ */
window.Module08 = {
  id: '8',
  title: 'Le passé',
  intro: 'Raconter sa journée d’hier, un voyage, des souvenirs. Le passé suédois est plus simple qu’en français : il n’y a qu’un seul temps à apprendre (le « préteritum »), et la règle V2 s’applique exactement comme au présent.',

  vocab: [
    { sv: 'igår', fr: 'hier' },
    { sv: 'i förra veckan', fr: 'la semaine dernière' },
    { sv: 'förra året', fr: 'l’année dernière' },
    { sv: 'gå', fr: 'aller (inf.)' },
    { sv: 'gick', fr: 'est allé (passé de gå)' },
    { sv: 'vara', fr: 'être (inf.)' },
    { sv: 'var', fr: 'était (passé de vara)' },
    { sv: 'ha', fr: 'avoir (inf.)' },
    { sv: 'hade', fr: 'avait (passé de ha)' },
    { sv: 'äta', fr: 'manger (inf.)' },
    { sv: 'åt', fr: 'a mangé (passé de äta)' },
    { sv: 'dricka', fr: 'boire (inf.)' },
    { sv: 'drack', fr: 'a bu (passé de dricka)' },
    { sv: 'köpa', fr: 'acheter (inf.)' },
    { sv: 'köpte', fr: 'a acheté (passé de köpa)' },
    { sv: 'sova', fr: 'dormir (inf.)' },
    { sv: 'sov', fr: 'a dormi (passé de sova)' },
    { sv: 'bo', fr: 'habiter (inf.)' },
    { sv: 'bodde', fr: 'a habité (passé de bo)' },
    { sv: 'se', fr: 'voir (inf.)' },
    { sv: 'såg', fr: 'a vu (passé de se)' },
    { sv: 'ta', fr: 'prendre (inf.)' },
    { sv: 'tog', fr: 'a pris (passé de ta)' },
    { sv: 'göra', fr: 'faire (inf.)' },
    { sv: 'gjorde', fr: 'a fait (passé de göra)' },
    { sv: 'bli', fr: 'devenir (inf.)' },
    { sv: 'blev', fr: 'est devenu (passé de bli)' },
    { sv: 'flytta', fr: 'déménager (inf.)' },
    { sv: 'flyttade', fr: 'a déménagé (passé de flytta)' },
    { sv: 'semester', fr: 'vacances (on dit : « vara på semester »)' }
  ],

  grammar: [
    {
      title: 'Les verbes réguliers au passé : -ade ou -de',
      html: `
<p>La grande majorité des verbes suédois sont <b>réguliers</b> : on retire le -a de l’infinitif et on ajoute <b>-ade</b> (ou <b>-de</b> après certaines consonnes) :</p>
<table class="vocab-table">
  <thead><tr><th>Infinitif</th><th>Présent</th><th>Passé</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>prata</td><td>pratar</td><td><b>pratade</b></td><td>parler → il parlait / a parlé</td></tr>
    <tr><td>arbeta</td><td>arbetar</td><td><b>arbetade</b></td><td>travailler → il travaillait / a travaillé</td></tr>
    <tr><td>flytta</td><td>flyttar</td><td><b>flyttade</b></td><td>déménager → il déménageait / a déménagé</td></tr>
    <tr><td>sova</td><td>sover</td><td><b>sov</b></td><td>dormir → (irrégulier !)</td></tr>
  </tbody>
</table>
<p>Le passé suédois couvre à la fois notre <b>imparfait</b> et notre <b>passé composé</b> : « I går <b>sov</b> jag » = hier, je dormais / j’ai dormi. Le contexte fait le travail.</p>`
    },
    {
      title: 'Les verbes irréguliers à connaître par cœur',
      html: `
<p>Une vingtaine de verbes changent de façon irrégulière au passé. Ce sont les plus utilisés, donc on les mémorise en bloc :</p>
<table class="vocab-table">
  <thead><tr><th>Infinitif</th><th>Passé</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>gå</td><td><b>gick</b></td><td>aller → il est allé</td></tr>
    <tr><td>vara</td><td><b>var</b></td><td>être → il était</td></tr>
    <tr><td>ha</td><td><b>hade</b></td><td>avoir → il avait</td></tr>
    <tr><td>äta</td><td><b>åt</b></td><td>manger → il a mangé</td></tr>
    <tr><td>dricka</td><td><b>drack</b></td><td>boire → il a bu</td></tr>
    <tr><td>se</td><td><b>såg</b></td><td>voir → il a vu</td></tr>
    <tr><td>ta</td><td><b>tog</b></td><td>prendre → il a pris</td></tr>
    <tr><td>göra</td><td><b>gjorde</b></td><td>faire → il a fait</td></tr>
    <tr><td>bli</td><td><b>blev</b></td><td>devenir → il est devenu</td></tr>
    <tr><td>komma</td><td><b>kom</b></td><td>venir → il est venu</td></tr>
  </tbody>
</table>
<p>Exemples : <i>Jag <b>gick</b> till jobbet.</i> (Je suis allé au travail.) · <i>Hon <b>var</b> trött.</i> (Elle était fatiguée.) · <i>Vi <b>var på</b> semester i juli.</i> (Nous étions en vacances en juillet.)</p>`
    },
    {
      title: 'Raconter au passé : V2, questions, négation',
      html: `
<p>La règle V2 fonctionne exactement comme au présent, avec « <b>igår</b> » (hier) en tête de phrase :</p>
<ul>
  <li><i><b>Igår</b> gick <b>jag</b> till jobbet.</i> — Hier, je suis allé au travail.</li>
  <li><i><b>I förra veckan</b> träffade <b>vi</b> vänner.</i> — La semaine dernière, nous avons rencontré des amis.</li>
</ul>
<p>Questions au passé : le verbe reste en 2ᵉ position (ou en tête pour les questions oui/non) :</p>
<ul>
  <li><i><b>Vad gjorde du</b> igår?</i> — Qu’as-tu fait hier ?</li>
  <li><i><b>Var du</b> sjuk?</i> — Étais-tu malade ?</li>
</ul>
<p>Négation : « <b>inte</b> » après le verbe, comme au présent :</p>
<ul>
  <li><i>Jag <b>var inte</b> trött.</i> — Je n’étais pas fatigué.</li>
  <li><i>Hon <b>sov inte</b> bra.</i> — Elle n’a pas bien dormi.</li>
</ul>`
    }
  ],

  exercises: [
    {
      id: 'm8-1', type: 'qcm',
      prompt: 'Jag ___ till jobbet igår. (aller)',
      options: ['gick', 'går', 'gå', 'gådde'],
      answer: 0,
      speakText: 'Jag gick till jobbet igår.',
      explain: 'Passé de « gå » (aller) = « gick ». Un des irréguliers les plus utiles !'
    },
    {
      id: 'm8-2', type: 'qcm',
      prompt: 'Hon ___ trött igår. (être)',
      options: ['var', 'är', 'vara', 'vart'],
      answer: 0,
      speakText: 'Hon var trött igår.',
      explain: 'Passé de « vara » = « var ». « Hon var trött » = elle était fatiguée.'
    },
    {
      id: 'm8-3', type: 'qcm',
      prompt: 'Vi ___ semester i juli. (avoir)',
      options: ['hade', 'har', 'ha', 'haver'],
      answer: 0,
      speakText: 'Vi hade semester i juli.',
      explain: 'Passé de « ha » = « hade ». « Hade semester » = avoir des vacances. (On dit aussi « vara på semester » = être en vacances.)'
    },
    {
      id: 'm8-4', type: 'qcm',
      prompt: 'Jag ___ bröd och ost till lunch. (manger)',
      options: ['åt', 'äter', 'äta', 'ätade'],
      answer: 0,
      speakText: 'Jag åt bröd och ost till lunch.',
      explain: 'Passé de « äta » = « åt » (irrégulier, sans -e !).'
    },
    {
      id: 'm8-5', type: 'qcm',
      prompt: 'Han ___ kaffe till frukost. (boire)',
      options: ['drack', 'dricker', 'dricka', 'drickte'],
      answer: 0,
      speakText: 'Han drack kaffe till frukost.',
      explain: 'Passé de « dricka » = « drack » (irrégulier, voyelle changée).'
    },
    {
      id: 'm8-6', type: 'qcm',
      prompt: 'Vi ___ en film på TV. (voir)',
      options: ['såg', 'ser', 'se', 'sågen'],
      answer: 0,
      speakText: 'Vi såg en film på TV.',
      explain: 'Passé de « se » (voir) = « såg », qui se prononce « sôg » (o long, comme « å »).'
    },
    {
      id: 'm8-7', type: 'qcm',
      prompt: 'Jag ___ tåget till Stockholm. (prendre)',
      options: ['tog', 'tar', 'ta', 'toge'],
      answer: 0,
      speakText: 'Jag tog tåget till Stockholm.',
      explain: 'Passé de « ta » = « tog ». « Ta tåget » = prendre le train.'
    },
    {
      id: 'm8-8', type: 'qcm',
      prompt: 'Vad ___ du igår? (faire)',
      options: ['gjorde', 'gör', 'göra', 'gjort'],
      answer: 0,
      speakText: 'Vad gjorde du igår?',
      explain: 'Passé de « göra » = « gjorde ». « Vad gjorde du? » = qu’as-tu fait ?'
    },
    {
      id: 'm8-9', type: 'qcm',
      prompt: 'Igår ___ jag till butiken. (aller, V2 !)',
      options: ['gick', 'går', 'gå', 'gicko'],
      answer: 0,
      speakText: 'Igår gick jag till butiken.',
      explain: 'V2 : « igår » + verbe + sujet. Passé de gå = gick.'
    },
    {
      id: 'm8-10', type: 'match',
      prompt: 'Associe chaque infinitif irrégulier à son passé.',
      pairs: [['gå', 'gick'], ['vara', 'var'], ['ha', 'hade'], ['äta', 'åt'], ['dricka', 'drack'], ['se', 'såg']]
    },
    {
      id: 'm8-11', type: 'match',
      prompt: 'Associe chaque verbe à son passé.',
      pairs: [['prata', 'pratade'], ['arbeta', 'arbetade'], ['flytta', 'flyttade'], ['sova', 'sov']]
    },
    {
      id: 'm8-12', type: 'fill',
      prompt: 'Jag ___ till Paris i förra veckan. (aller)',
      word: 'gick',
      bank: ['gick', 'går', 'gå', 'gårde'],
      explain: '« Gick » = est allé (passé de gå).'
    },
    {
      id: 'm8-13', type: 'fill',
      prompt: 'Hon ___ en bil i mars. (acheter)',
      word: 'köpte',
      bank: ['köpte', 'köper', 'köpa', 'köpt'],
      explain: 'Passé de « köpa » = « köpte » (radical + -te, comme « bodde »).'
    },
    {
      id: 'm8-14', type: 'fill',
      prompt: 'Vi ___ inte TV igår. (voir)',
      word: 'såg',
      bank: ['såg', 'ser', 'se', 'sågade'],
      explain: 'Passé de « se » = « såg ». Négation : « inte » après le verbe → « såg inte ».'
    },
    {
      id: 'm8-15', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Igår åt jag pannkakor till frukost.',
      options: ['Hier, j’ai mangé des crêpes au petit-déjeuner.', 'Aujourd’hui, je mange des crêpes.', 'Demain, je mangerai des crêpes.', 'Hier, j’ai bu du thé au petit-déjeuner.'],
      answer: 0,
      explain: '« Äta » → « åt » au passé. V2 : « igår åt jag ».'
    },
    {
      id: 'm8-16', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag var trött, så jag sov tidigt.',
      options: ['J’étais fatigué, alors je me suis couché tôt.', 'Je suis fatigué, alors je dors tôt.', 'J’étais en forme, alors je me suis levé tôt.', 'J’avais faim, alors je me suis couché tôt.'],
      answer: 0,
      explain: '« Var » = était (passé de vara). « Sov » = dormi (passé de sova).'
    },
    {
      id: 'm8-17', type: 'dictee',
      prompt: 'Écoute et écris le mot (4 lettres).',
      text: 'gick',
      explain: 'G-I-C-K : « gick » (est allé, passé de gå).'
    },
    {
      id: 'm8-18', type: 'dictee',
      prompt: 'Écoute et écris le mot (3 lettres).',
      text: 'såg',
      explain: 'S-Å-G : « såg » (a vu, passé de se). Le « å » se prononce « o ».'
    },
    {
      id: 'm8-19', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'gjorde',
      explain: 'G-J-O-R-D-E : « gjorde » (a fait, passé de göra).'
    },
    {
      id: 'm8-20', type: 'translate',
      fr: 'Hier, je suis allé au travail.',
      answer: 'Igår gick jag till jobbet.',
      accept: ['Igår gick jag till jobbet.', 'Jag gick till jobbet igår.'],
      speakText: 'Igår gick jag till jobbet.',
      explain: '« Gick » = suis allé. V2 : « Igår gick jag… » ou adverbe en fin de phrase.'
    },
    {
      id: 'm8-21', type: 'translate',
      fr: 'Qu’est-ce que tu as fait hier ?',
      answer: 'Vad gjorde du igår?',
      accept: ['Vad gjorde du igår?'],
      speakText: 'Vad gjorde du igår?',
      explain: '« Gör » → « gjorde » au passé. Question : « Vad » + verbe + sujet.'
    },
    {
      id: 'm8-22', type: 'translate',
      fr: 'Je n’étais pas fatigué.',
      answer: 'Jag var inte trött.',
      accept: ['Jag var inte trött.'],
      speakText: 'Jag var inte trött.',
      explain: 'Négation au passé aussi : « inte » juste après le verbe → « var inte ».'
    }
  ]
};
