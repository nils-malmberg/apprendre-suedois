/* ============================================================
   Module 5 — Nöje & hobbies  [Rivstart Kapitel 5]
   ============================================================ */
window.Module05 = {
  id: '5',
  title: 'Nöje & hobbies',
  intro: 'Parler de tes loisirs et de ce que tu aimes : « Jag gillar att simma » (j’aime nager), « Jag tycker om fotboll » (j’aime le football). Le chapitre 5 du manuel, c’est le film, la musique, le sport… et deux verbes très différents — « gilla » et « tycka om » — qu’il ne faut jamais confondre.',

  vocab: [
    { sv: 'en film', fr: 'un film' },
    { sv: 'en skräckfilm', fr: 'un film d’horreur' },
    { sv: 'en komedi', fr: 'une comédie' },
    { sv: 'en konsert', fr: 'un concert' },
    { sv: 'teater', fr: 'théâtre (på teater = au théâtre)' },
    { sv: 'musik', fr: 'musique' },
    { sv: 'en bok', fr: 'un livre' },
    { sv: 'sport', fr: 'sport' },
    { sv: 'fotboll', fr: 'football' },
    { sv: 'ett spel', fr: 'un jeu' },
    { sv: 'en hobby', fr: 'un hobby, un passe-temps' },
    { sv: 'en match', fr: 'un match' },
    { sv: 'att gilla', fr: 'aimer, apprécier (gillar)' },
    { sv: 'att tycka om', fr: 'aimer, apprécier (tycker om)' },
    { sv: 'att se på', fr: 'regarder' },
    { sv: 'att lyssna på', fr: 'écouter' },
    { sv: 'att läsa', fr: 'lire' },
    { sv: 'att spela', fr: 'jouer (d’un instrument, d’un sport)' },
    { sv: 'att simma', fr: 'nager' },
    { sv: 'att cykla', fr: 'faire du vélo' },
    { sv: 'att dansa', fr: 'danser' },
    { sv: 'att sjunga', fr: 'chanter' },
    { sv: 'rolig', fr: 'amusant (roligt / roliga)' },
    { sv: 'intressant', fr: 'intéressant' },
    { sv: 'romantisk', fr: 'romantique' }
  ],

  grammar: [
    {
      title: '« gillar att » + infinitif vs « tycker om » + nom',
      html: `
<p>Deux verbes pour dire « aimer », mais avec des constructions différentes :</p>
<table class="vocab-table">
  <thead><tr><th>Verbe</th><th>Construction</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>gilla</b> (gillar)</td><td><b>att</b> + infinitif</td><td><i>Jag gillar <b>att simma</b>.</i> (J’aime nager.)</td></tr>
    <tr><td><b>gilla</b> (gillar)</td><td>+ nom</td><td><i>Jag gillar <b>fotboll</b>.</i> (J’aime le football.)</td></tr>
    <tr><td><b>tycka om</b> (tycker om)</td><td>+ nom / pronom</td><td><i>Jag tycker om <b>fotboll</b>.</i> (J’aime le football.)</td></tr>
    <tr><td><b>tycka om</b> (tycker om)</td><td>+ pronom</td><td><i>Jag tycker om <b>dig</b>.</i> (Je t’aime bien / tu me plais.)</td></tr>
  </tbody>
</table>
<p>Le plus courant : <b>gillar att + infinitif</b> pour une activité (gillar att simma, att läsa, att spela gitarr) et <b>tycker om + nom</b> pour une chose ou une personne. Les deux verbes peuvent aussi prendre l’autre forme (Jag gillar fotboll, Jag tycker om att simma), mais retiens ces combinaisons comme les plus naturelles.</p>
<p>Attention : « tycka om » se conjugue <b>tycker</b> (jag tycker, du tycker, han tycker) — irrégulier, à apprendre par cœur !</p>`
    },
    {
      title: 'L’accord des adjectifs : en / ett / pluriel',
      html: `
<p>En suédois, l’adjectif s’accorde avec le genre du nom. Trois formes à retenir :</p>
<table class="vocab-table">
  <thead><tr><th>Type de nom</th><th>Forme de l’adjectif</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>en</b> (utrum)</td><td>base (pas de suffixe)</td><td><i>en romantisk film</i> (un film romantique)</td></tr>
    <tr><td><b>ett</b> (neutrum)</td><td>+ <b>t</b></td><td><i>ett romantiskt spel</i> (un jeu romantique)</td></tr>
    <tr><td><b>plural</b> / <b>défini</b></td><td>+ <b>a</b></td><td><i>romantiska filmer</i>, <i>den romantiska filmen</i></td></tr>
  </tbody>
</table>
<p>Autres exemples utiles :</p>
<ul>
  <li><b>intressant</b> : en intressant bok, ett intressant spel, intressanta böcker</li>
  <li><b>tråkig</b> (ennuyeux) : en tråkig film, ett tråkigt spel, tråkiga filmer</li>
  <li><b>svår</b> (difficile) : en svår bok, ett svårt spel, svåra böcker</li>
  <li><b>rolig</b> (amusant) : en rolig helg, ett roligt spel, roliga dagar</li>
</ul>
<p>Règle simple : <b>en → base, ett → +t, pluriel et défini → +a</b>. C’est la même logique que « italien / italiana / italiani » en italien !</p>`
    },    {
      title: 'Les verbes à préposition figée',
      html: `
<p>Certains verbes exigent <b>toujours</b> la même préposition. Pour un francophone, c’est le piège : la préposition vient <b>après</b> le verbe, et elle ne se traduit pas.</p>
<table class="vocab-table">
  <thead><tr><th>Verbe</th><th>Préposition</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>se på</b> (regarder)</td><td><b>på</b></td><td><i>Jag ser <b>på</b> en film.</i> (Je regarde un film.)</td></tr>
    <tr><td><b>lyssna på</b> (écouter)</td><td><b>på</b></td><td><i>Jag lyssnar <b>på</b> musik.</i> (J’écoute de la musique.)</td></tr>
    <tr><td><b>spela</b> (jouer)</td><td>— (pas de préposition)</td><td><i>Jag spelar gitarr.</i> (Je joue de la guitare.)</td></tr>
    <tr><td><b>läsa</b> (lire)</td><td>— (pas de préposition)</td><td><i>Jag läser en bok.</i> (Je lis un livre.)</td></tr>
  </tbody>
</table>
<p>Ne dis jamais « jag ser en film » ni « jag lyssnar musik » : il faut <b>se på en film</b> et <b>lyssna på musik</b>. À l’inverse, « spela » et « läsa » se construisent <b>sans</b> préposition : spela gitarr, läsa en bok.</p>`
    },
    {
      title: 'La négation : gillar inte / tycker inte om',
      html: `
<p>Comme toujours, <b>inte</b> se place <b>après le verbe conjugué</b>. Avec « tycka om », le « om » reste après « inte » :</p>
<ul>
  <li><i>Jag gillar <b>inte</b> skräckfilmer.</i> (Je n’aime pas les films d’horreur.)</li>
  <li><i>Jag tycker <b>inte om</b> fotboll.</i> (Je n’aime pas le football.)</li>
  <li><i>Hon gillar <b>inte</b> att dansa.</i> (Elle n’aime pas danser.)</li>
</ul>
<p>Remarque : « skräckfilmer » est un pluriel (en skräckfilm → skräckfilmer). On peut aussi dire « jag gillar inte skräckfilm » (singulier indéfini) — les deux sont corrects pour parler en général.</p>`
    },
    {
      title: 'Poser des questions sur les loisirs',
      html: `
<p>Quelques questions utiles pour parler de ses hobbies :</p>
<table class="vocab-table">
  <thead><tr><th>Question</th><th>Réponse type</th></tr></thead>
  <tbody>
    <tr><td><b>Vad gillar du att göra?</b> (Qu’aimes-tu faire ?)</td><td><i>Jag gillar att simma och läsa.</i></td></tr>
    <tr><td><b>Vad är din hobby?</b> (Quelle est ton hobby ?)</td><td><i>Min hobby är fotboll.</i></td></tr>
    <tr><td><b>Tycker du om film?</b> (Aimes-tu les films ?)</td><td><i>Ja, jag tycker om komedier.</i></td></tr>
    <tr><td><b>Spelar du något instrument?</b> (Joues-tu d’un instrument ?)</td><td><i>Ja, jag spelar gitarr.</i></td></tr>
  </tbody>
</table>
<p>Et pour répondre à « Vad gör du du på fritiden ? » (Qu’est-ce que tu fais pendant ton temps libre ?) : <i>Jag lyssnar på musik och ser på tv.</i> (J’écoute de la musique et je regarde la télé.)</p>`
    },
    {
      title: 'Les adjectifs de jugement : roligt, tråkigt, intressant',
      html: `
<p>Pour donner ton avis sur quelque chose, utilise <b>det är + adjectif</b>. Attention : avec « det » (pronom neutre), l’adjectif prend toujours <b>-t</b> :</p>
<ul>
  <li><i><b>Det är roligt</b> att simma.</i> (C’est amusant de nager.)</li>
  <li><i><b>Det är tråkigt</b> att vänta.</i> (C’est ennuyeux d’attendre.)</li>
  <li><i><b>Det är intressant</b> att läsa om Sverige.</i> (C’est intéressant de lire sur la Suède.)</li>
  <li><i><b>Det är lätt</b> / <b>Det är svårt</b>.</i> (C’est facile / C’est difficile.)</li>
</ul>
<p>Mais si tu décris un nom précis, l’adjectif s’accorde comme d’habitude : <i>Filmen är <b>rolig</b>.</i> (Le film est amusant.) / <i>Boken är <b>intressant</b>.</i> (Le livre est intéressant — en-word, base) / <i>Spelet är <b>roligt</b>.</i> (Le jeu est amusant — ett-word, +t).</p>`
    }
  ],

  exercises: [
    {
      id: 'm05-1', type: 'qcm',
      prompt: 'Comment dire « J’aime nager » ?',
      options: ['Jag gillar att simma.', 'Jag tycker att simma.', 'Jag gillar simma.', 'Jag tycker simma.'],
      answer: 0,
      speakText: 'Jag gillar att simma.',
      explain: '« gillar att » + infinitif : « Jag gillar att simma ». Ne pas oublier « att » devant l’infinitif avec « gilla ».'
    },
    {
      id: 'm05-2', type: 'qcm',
      prompt: 'Complète : « Jag tycker ___ fotboll. » (j’aime le football)',
      options: ['att', 'om', 'på', 'til'],
      answer: 1,
      speakText: 'Jag tycker om fotboll.',
      explain: '« tycka om » + nom : « Jag tycker om fotboll ». « om » fait partie du verbe, on ne peut pas l’omettre.'
    },
    {
      id: 'm05-3', type: 'qcm',
      prompt: 'Quelle forme correcte pour « un jeu romantique » (ett spel) ?',
      options: ['en romantisk spel', 'ett romantiskt spel', 'ett romantisk spel', 'en romantiskt spel'],
      answer: 1,
      speakText: 'Ett romantiskt spel.',
      explain: '« spel » est un mot en ett → adjectif +t : « ett romantiskt spel ». « film » (en) → « en romantisk film ».'
    },
    {
      id: 'm05-4', type: 'qcm',
      prompt: 'Comment dire « Je regarde un film » ?',
      options: ['Jag ser en film.', 'Jag tittar en film.', 'Jag ser til en film.', 'Jag ser på en film.'],
      answer: 3,
      speakText: 'Jag ser på en film.',
      explain: '« se på » = regarder, avec la préposition « på » après le verbe : « Jag ser på en film ».'
    },
    {
      id: 'm05-5', type: 'qcm',
      prompt: 'Quelle traduction pour « Elle n’aime pas danser » ?',
      options: ['Hon tycker inte dansa.', 'Hon gillar att inte dansa.', 'Hon gillar inte att dansa.', 'Hon inte gillar dansa.'],
      answer: 2,
      speakText: 'Hon gillar inte att dansa.',
      explain: 'Négation : « inte » après le verbe conjugué « gillar », puis « att dansa ». « Hon gillar inte att dansa ».'
    },
    {
      id: 'm05-6', type: 'qcm',
      prompt: 'Complète : « Jag lyssnar ___ musik i bilen. »',
      options: ['til', 'att', 'på', 'om'],
      answer: 2,
      speakText: 'Jag lyssnar på musik i bilen.',
      explain: '« lyssna på » = écouter, préposition figée « på » : « Jag lyssnar på musik ».'
    },
    {
      id: 'm05-7', type: 'qcm',
      prompt: 'Quelle phrase est correcte ?',
      options: ['Det är rolig att simma.', 'Det är roliga att simma.', 'Det är roligast att simma.', 'Det är roligt att simma.'],
      answer: 3,
      speakText: 'Det är roligt att simma.',
      explain: 'Avec « det » (situation impersonnelle), l’adjectif prend toujours -t : « Det är roligt att simma ».'
    },
    {
      id: 'm05-8', type: 'qcm',
      prompt: 'Comment dire « Quelle est ton hobby ? » ?',
      options: ['Vilken hobby du har?', 'Hur hobby du?', 'Vad är din hobby?', 'Vad heter din hobby?'],
      answer: 2,
      explain: '« Vad är din hobby ? » = Quelle est ton hobby ? On peut aussi dire « Vad gillar du att göra ? » (Qu’aimes-tu faire ?).'
    },
    {
      id: 'm05-9', type: 'match',
      prompt: 'Associe les activités et leur traduction.',
      pairs: [
        ['att simma', 'nager'],
        ['att cykla', 'faire du vélo'],
        ['att dansa', 'danser'],
        ['att sjunga', 'chanter'],
        ['att spela gitarr', 'jouer de la guitare'],
        ['att läsa', 'lire']
      ]
    },
    {
      id: 'm05-10', type: 'match',
      prompt: 'Associe les mots et leur traduction.',
      pairs: [
        ['en film', 'un film'],
        ['en konsert', 'un concert'],
        ['en skräckfilm', 'un film d’horreur'],
        ['en komedi', 'une comédie'],
        ['en match', 'un match'],
        ['ett spel', 'un jeu']
      ]
    },
    {
      id: 'm05-11', type: 'match',
      prompt: 'Associe les adjectifs et leur traduction.',
      pairs: [
        ['rolig', 'amusant'],
        ['tråkig', 'ennuyeux'],
        ['intressant', 'intéressant'],
        ['romantisk', 'romantique'],
        ['svår', 'difficile'],
        ['lätt', 'facile']
      ]
    },
    {
      id: 'm05-12', type: 'match',
      prompt: 'Associe les verbes et leur construction.',
      pairs: [
        ['gillar att', '+ infinitif'],
        ['tycker om', '+ nom'],
        ['ser på', '+ nom (regarder)'],
        ['lyssnar på', '+ nom (écouter)'],
        ['spelar', '+ instrument (sans préposition)'],
        ['läser', '+ nom (sans préposition)']
      ]
    },
    {
      id: 'm05-13', type: 'fill',
      prompt: 'Complète : « Jag gillar ___ simma. »',
      word: 'att',
      bank: ['att', 'om', 'på', 'til'],
      explain: '« gillar att » + infinitif : « Jag gillar att simma » (J’aime nager).'
    },
    {
      id: 'm05-14', type: 'fill',
      prompt: 'Complète : « Jag tycker ___ fotboll. » (j’aime le football)',
      word: 'om',
      bank: ['om', 'att', 'på', 'for'],
      explain: '« tycker om » + nom : « Jag tycker om fotboll ». « om » est inséparable du verbe.'
    },
    {
      id: 'm05-15', type: 'fill',
      prompt: 'Complète : « Vi lyssnar ___ musik. »',
      word: 'på',
      bank: ['på', 'att', 'om', 'til'],
      explain: '« lyssna på » = écouter, préposition figée « på » : « Vi lyssnar på musik ».'
    },
    {
      id: 'm05-16', type: 'fill',
      prompt: 'Complète : « Det är ___ (rolig) att dansa. »',
      word: 'roligt',
      bank: ['roligt', 'rolig', 'roliga', 'roligare'],
      explain: 'Avec « det » (situation impersonnelle), l’adjectif prend -t : « Det är roligt att dansa » (C’est amusant de danser).'
    },
    {
      id: 'm05-17', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Jag gillar att lyssna på musik.',
      options: [
        'Jag gillar att lyssna på musik.',
        'Jag gillar att lyssna til musik.',
        'Jag tycker att lyssna på musik.',
        'Jag gillar lyssna på musik.'
      ],
      answer: 0,
      explain: '« gillar att » + « lyssna på musik » (écouter de la musique). La préposition « på » est obligatoire après « lyssna ».'
    },
    {
      id: 'm05-18', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Vi tycker om att se på film på fredag.',
      options: [
        'Vi tycker om att se film på fredag.',
        'Vi gillar om att se på film på fredag.',
        'Vi tycker om att se på film på fredag.',
        'Vi tycker att se på film på fredag.'
      ],
      answer: 2,
      explain: '« tycker om att se på film » — « tycka om » + « att » + infinitif, et « se på » avec sa préposition « på ».'
    },
    {
      id: 'm05-19', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Hon spelar gitarr och sjunger.',
      options: [
        'Hon spelar gitarr och sjunger.',
        'Hon spelar på gitarr och sjunger.',
        'Hon spelar gitarr och sjunga.',
        'Hon spelar til gitarr och sjunger.'
      ],
      answer: 0,
      explain: '« spela gitarr » (jouer de la guitare) sans préposition, et « sjunga » (chanter) à l’infinitif après « och ».'
    },
    {
      id: 'm05-20', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Filmen är jätterolig men boken är tråkig.',
      options: [
        'Filmen är jätteroligt men boken är tråkig.',
        'Filmen är jätterolig men boken är tråkig.',
        'Filmen är rolig men boken är tråkigt.',
        'Filmen är jätterolig men boken är tråket.'
      ],
      answer: 1,
      explain: '«Filmen» (en) → « rolig » (base) ; « boken » (en) → « tråkig » (base). Les deux sont des mots en en, donc adjectifs sans suffixe.'
    },
    {
      id: 'm05-21', type: 'dictee',
      prompt: 'Écoute et écris le mot : « skräckfilm » (10 lettres).',
      text: 'skräckfilm',
      explain: 'S-K-RÄ-C-K-F-I-L-M — « skräckfilm » (film d’horreur). Attention : « ä » et le k dur après r (skräck, pas « skrck »).'
    },
    {
      id: 'm05-22', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Jag gillar att simma. » (5 mots)',
      text: 'Jag gillar att simma.',
      explain: '« Jag gillar att simma » — « gillar att » + infinitif. N’oublie pas « att » devant « simma ».'
    },
    {
      id: 'm05-23', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Vi lyssnar på musik. » (5 mots)',
      text: 'Vi lyssnar på musik.',
      accept: ['Vi lyssnar pa musik.'],
      explain: '« Vi lyssnar på musik » — « lyssna på » avec la préposition figée « på ». Attention à l’orthographe de « musik » (k final, pas « musiq »).'
    },
    {
      id: 'm05-24', type: 'translate',
      fr: 'J’aime écouter de la musique.',
      answer: 'Jag gillar att lyssna på musik.',
      accept: ['Jag tycker om att lyssna på musik.'],
      speakText: 'Jag gillar att lyssna på musik.',
      explain: '« gillar att » + infinitif, et « lyssna på musik » avec la préposition « på ».'
    },
    {
      id: 'm05-25', type: 'translate',
      fr: 'Elle n’aime pas les films d’horreur.',
      answer: 'Hon gillar inte skräckfilmer.',
      accept: ['Hon gillar inte skräckfilm.', 'Hon tycker inte om skräckfilmer.'],
      speakText: 'Hon gillar inte skräckfilmer.',
      explain: 'Négation : « inte » après « gillar ». Pluriel de « en skräckfilm » : « skräckfilmer ».'
    },
    {
      id: 'm05-26', type: 'translate',
      fr: 'Nous regardons un film comique ce soir.',
      answer: 'Vi ser på en komedi i kväll.',
      accept: ['Vi ser på en komedifilm i kväll.', 'Vi tittar på en komedi i kväll.'],
      speakText: 'Vi ser på en komedi i kväll.',
      explain: '« se på » + nom : « Vi ser på en komedi ». « i kväll » = ce soir, sans préposition.'
    },
    {
      id: 'm05-27', type: 'translate',
      fr: 'Est-ce que le jeu est intéressant ? Oui, il est très amusant.',
      answer: 'Är spelet intressant? Ja, det är jätteroligt.',
      accept: ['Ar spelet intressant? Ja, det ar jatteroligt.', 'Är spelet intressant Ja, det är jätteroligt.'],
      speakText: 'Är spelet intressant? Ja, det är jätteroligt.',
      explain: '« ett spel » → défini « spelet ». Question : verbe en tête (« Är spelet…? »). Après « det » (impersonnel), l’adjectif prend -t : « jätteroligt ».'
    }
  ]
};
