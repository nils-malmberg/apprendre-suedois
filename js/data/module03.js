/* ============================================================
   Module 3 — Le présent : vara, ha, finnas et la négation
   ============================================================ */
window.Module03 = {
  id: '3',
  title: 'Le présent',
  intro: 'Bonne nouvelle : le suédois ne conjugue presque pas. Une forme du présent pour toutes les personnes, quelques verbes irréguliers à retenir (vara, ha, finnas…), et une règle simple pour la négation.',

  vocab: [
    { sv: 'vara', fr: 'être' },
    { sv: 'är', fr: 'est (présent de vara)' },
    { sv: 'ha', fr: 'avoir' },
    { sv: 'har', fr: 'a (présent de ha)' },
    { sv: 'finnas', fr: 'exister' },
    { sv: 'finns', fr: 'existe (présent de finnas)' },
    { sv: 'bo', fr: 'habiter' },
    { sv: 'bor', fr: 'habite (présent de bo)' },
    { sv: 'tala', fr: 'parler' },
    { sv: 'prata', fr: 'parler / discuter' },
    { sv: 'pratar', fr: 'parle (présent de prata)' },
    { sv: 'förstå', fr: 'comprendre' },
    { sv: 'förstår', fr: 'comprend (présent de förstå)' },
    { sv: 'kunna', fr: 'pouvoir / savoir faire' },
    { sv: 'kan', fr: 'peut / sait faire (présent de kunna)' },
    { sv: 'vilja', fr: 'vouloir' },
    { sv: 'vill', fr: 'veut (présent de vilja)' },
    { sv: 'gilla', fr: 'aimer' },
    { sv: 'äta', fr: 'manger' },
    { sv: 'äter', fr: 'mange (présent de äta)' },
    { sv: 'dricka', fr: 'boire' },
    { sv: 'dricker', fr: 'boit (présent de dricka)' },
    { sv: 'sova', fr: 'dormir' },
    { sv: 'sover', fr: 'dort (présent de sova)' },
    { sv: 'gå', fr: 'aller' },
    { sv: 'går', fr: 'va (présent de gå)' },
    { sv: 'komma', fr: 'venir' },
    { sv: 'kommer', fr: 'vient (présent de komma)' },
    { sv: 'leva', fr: 'vivre' },
    { sv: 'inte', fr: 'ne… pas (négation)' },
    { sv: 'aldrig', fr: 'jamais' },
    { sv: 'ibland', fr: 'parfois' },
    { sv: 'alltid', fr: 'toujours' },
    { sv: 'nu', fr: 'maintenant' },
    { sv: 'hungrig', fr: 'affamé' }
  ],

  grammar: [
    {
      title: 'Le présent : une seule forme pour toutes les personnes',
      html: `
<p>La conjugaison suédoise est d'une simplicité déconcertante : <b>le présent est identique pour toutes les personnes</b> (je, tu, il, elle, nous, vous, ils). Pas de -s, pas de -ons, rien.</p>
<p>La plupart des verbes en <b>-a</b> ajoutent simplement <b>-r</b> au radical : <i>prata → pratar</i>. Les verbes courts changent de voyelle (umlaut) et ajoutent <b>-er</b> ou <b>-or</b> : <i>äta → äter</i>, <i>sova → sover</i>, <i>bo → bor</i>.</p>
<table class="vocab-table">
  <thead><tr><th>Infinitif</th><th>Présent (toutes les personnes)</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td>prata</td><td><b>pratar</b></td><td>Jag pratar svenska. · Hon pratar svenska.</td></tr>
    <tr><td>äta</td><td><b>äter</b></td><td>Jag äter bröd. · De äter bröd.</td></tr>
    <tr><td>bo</td><td><b>bor</b></td><td>Jag bor i Paris. · Vi bor i Paris.</td></tr>
    <tr><td>komma</td><td><b>kommer</b></td><td>Jag kommer från Frankrike. · Hon kommer från Frankrike.</td></tr>
  </tbody>
</table>
<p>À retenir : <i>att</i> + infinitif exprime une action en général (« manger »), le présent exprime le fait ici et maintenant : <i>Att äta är bra. Jag äter nu.</i></p>`
    },
    {
      title: 'Les irréguliers à connaître par cœur : vara, ha, finnas',
      html: `
<table class="vocab-table">
  <thead><tr><th>Infinitif</th><th>Présent</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td>vara (être)</td><td><b>är</b></td><td>Jag är fransk. · Det är bra.</td></tr>
    <tr><td>ha (avoir)</td><td><b>har</b></td><td>Jag har en bil. · Hon har två barn.</td></tr>
    <tr><td>finnas (exister)</td><td><b>finns</b></td><td>Det finns en park. · Det finns ingen buss.</td></tr>
    <tr><td>kunna (pouvoir)</td><td><b>kan</b></td><td>Jag kan simma. · Du kan hjälpa mig.</td></tr>
    <tr><td>vilja (vouloir)</td><td><b>vill</b></td><td>Jag vill kaffe. · Hon vill gå.</td></tr>
  </tbody>
</table>
<p><b>« Det finns… » = « il y a… / il existe… »</b> — c'est LA formule magique du suédois pour dire « il y a ». À retenir par cœur.</p>
<ul>
  <li><i>Det finns <b>en</b> park här.</i> — Il y a un parc ici.</li>
  <li><i>Det finns <b>ingen</b> park här.</i> — Il n'y a pas de parc ici. (négation avec <i>ingen/inget</i> : aucun(e))</li>
</ul>`
    },
    {
      title: 'La négation : « inte » se place après le verbe',
      html: `
<p>Le suédois n'a pas de « ne…pas » en deux temps. Un seul mot : <b>inte</b>, qui se place <b>immédiatement après le verbe</b>.</p>
<table class="vocab-table">
  <thead><tr><th>Français</th><th>Suédois</th></tr></thead>
  <tbody>
    <tr><td>Je ne mange pas de poisson.</td><td>Jag äter <b>inte</b> fisk.</td></tr>
    <tr><td>Elle ne dort pas.</td><td>Hon sover <b>inte</b>.</td></tr>
    <tr><td>Je ne suis pas affamé.</td><td>Jag är <b>inte</b> hungrig.</td></tr>
    <tr><td>Nous n'avons pas de voiture.</td><td>Vi har <b>inte</b> en bil.</td></tr>
  </tbody>
</table>
<p>Deux pièges à éviter :</p>
<ul>
  <li>« inte » ne se met <b>jamais</b> devant le verbe : <s>Jag inte äter fisk</s> → <i>Jag äter inte fisk.</i></li>
  <li>Avec « il y a » : <i>Det finns <b>ingen/inget</b>…</i> (aucun/aucune) plutôt que « finns inte en ».</li>
</ul>`
    }
  ],

  exercises: [
    {
      id: 'm3-1', type: 'qcm',
      prompt: 'Jag ___ från Frankrike.',
      options: ['kommer', 'komma', 'kom', 'komme'],
      answer: 0,
      speakText: 'Jag kommer från Frankrike.',
      explain: 'Présent de « komma » = « kommer », pareil pour toutes les personnes.'
    },
    {
      id: 'm3-2', type: 'qcm', speakText: 'är',
      prompt: 'Hon ___ svensk.',
      options: ['ar', 'är', 'vara', 'har'],
      answer: 1,
      explain: 'Présent de « vara » = « är ». « Hon är svensk » = elle est suédoise.'
    },
    {
      id: 'm3-3', type: 'qcm',
      prompt: 'Vi ___ en hund.',
      options: ['har', 'vara', 'finns', 'är'],
      answer: 0,
      speakText: 'Vi har en hund.',
      explain: '« Har » = avons. « Det finns » servirait pour « il y a », pas pour « nous avons ».'
    },
    {
      id: 'm3-4', type: 'qcm',
      prompt: 'Det ___ en park nära mitt hus.',
      options: ['finns', 'vara', 'har', 'är'],
      answer: 0,
      speakText: 'Det finns en park nära mitt hus.',
      explain: '« Det finns » = il y a. Formule magique à retenir par cœur.'
    },
    {
      id: 'm3-5', type: 'qcm',
      prompt: 'Han ___ svenska och franska.',
      options: ['prata', 'pratar', 'prater', 'pratarne'],
      answer: 1,
      speakText: 'Han pratar svenska och franska.',
      explain: 'Prata → pratar : on ajoute simplement -r au radical.'
    },
    {
      id: 'm3-6', type: 'qcm',
      prompt: 'Jag ___ kaffe till frukost.',
      options: ['dricker', 'dricka', 'drick', 'drickar'],
      answer: 0,
      speakText: 'Jag dricker kaffe till frukost.',
      explain: 'Dricka → dricker : on retire -a et on ajoute -er.'
    },
    {
      id: 'm3-7', type: 'match',
      prompt: 'Associe chaque infinitif à son présent.',
      pairs: [['vara', 'är'], ['ha', 'har'], ['finnas', 'finns'], ['kunna', 'kan'], ['vilja', 'vill']]
    },
    {
      id: 'm3-8', type: 'match',
      prompt: 'Associe chaque adverbe à sa traduction.',
      pairs: [['aldrig', 'jamais'], ['ibland', 'parfois'], ['alltid', 'toujours'], ['nu', 'maintenant'], ['inte', 'ne… pas']]
    },
    {
      id: 'm3-9', type: 'fill',
      prompt: 'Jag ___ i Paris.',
      word: 'bor',
      bank: ['bor', 'bo', 'bär', 'bur'],
      explain: '« Bor » = habite (présent de bo). « Jag bor i Paris ».'
    },
    {
      id: 'm3-10', type: 'fill',
      prompt: 'Vi ___ en liten katt.',
      word: 'har',
      bank: ['har', 'är', 'finns', 'var'],
      explain: '« Har » = avons. « Vi har en liten katt » = nous avons un petit chat.'
    },
    {
      id: 'm3-11', type: 'fill',
      prompt: 'Hon ___ bröd och ost till frukost.',
      word: 'äter',
      bank: ['äter', 'äta', 'ater', 'ätar'],
      explain: 'Äta → äter (voyelle modifiée : a → ä, + -er).'
    },
    {
      id: 'm3-12', type: 'qcm',
      prompt: 'Jag ___ inte hungrig.',
      options: ['är', 'var', 'vara', 'har'],
      answer: 0,
      speakText: 'Jag är inte hungrig.',
      explain: '« Je ne suis pas affamé » = jag är inte hungrig.'
    },
    {
      id: 'm3-13', type: 'qcm',
      prompt: 'Dans « Jag äter inte fisk », où se place « inte » ?',
      options: ['avant le verbe', 'immédiatement après le verbe', 'tout à la fin de la phrase', 'avant le sujet'],
      answer: 1,
      explain: 'Règle d’or : « inte » va juste après le verbe (ici : äter).'
    },
    {
      id: 'm3-14', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag heter Marie och jag bor i Paris.',
      options: ['Je m’appelle Marie et je vis à Paris.', 'Je m’appelle Marie et je vais à Paris.', 'Je m’appelle Marie et je travaille à Paris.', 'Marie s’appelle et je vis à Paris.'],
      answer: 0,
      explain: '« Bor » = habiter, pas « aller ».'
    },
    {
      id: 'm3-15', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Han pratar franska och engelska.',
      options: ['Il parle français et anglais.', 'Il parle français et suédois.', 'Il parle anglais et suédois.', 'Je parle français et anglais.'],
      answer: 0,
      explain: '« Han pratar franska och engelska » = il parle français et anglais.'
    },
    {
      id: 'm3-16', type: 'dictee',
      prompt: 'Écoute et écris le mot (3 lettres).',
      text: 'har',
      explain: 'H-A-R : « har » (a / avons, présent de ha).'
    },
    {
      id: 'm3-17', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'finns',
      explain: 'F-I-N-N-S : « finns » (existe, présent de finnas).'
    },
    {
      id: 'm3-18', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'sover',
      explain: 'S-O-V-E-R : « sover » (dort, présent de sova).'
    },
    {
      id: 'm3-19', type: 'translate',
      fr: 'Il habite à Stockholm.',
      answer: 'Han bor i Stockholm.',
      accept: ['Han bor i Stockholm.'],
      speakText: 'Han bor i Stockholm.',
      explain: '« Han bor i » = il habite à.'
    },
    {
      id: 'm3-20', type: 'translate',
      fr: 'Je comprends le suédois.',
      answer: 'Jag förstår svenska.',
      accept: ['Jag förstår svenska.'],
      speakText: 'Jag förstår svenska.',
      explain: '« Förstå » (comprendre) → « förstår » au présent.'
    },
    {
      id: 'm3-21', type: 'translate',
      fr: 'Elle ne dort pas.',
      answer: 'Hon sover inte.',
      accept: ['Hon sover inte.'],
      speakText: 'Hon sover inte.',
      explain: 'Négation : « inte » après le verbe → « sover inte ».'
    }
  ]
};
