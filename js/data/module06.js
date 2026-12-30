/* ============================================================
   Module 6 — La famille (étendue)  [Rivstart Kapitel 6]
   ============================================================ */
window.Module06 = {
  id: '6',
  title: 'La famille (étendue)',
  intro: 'Présenter sa famille élargie — mormor, farfar, kusiner, syskon — et utiliser les adjectifs possessifs : min, din, hans, hennes, vår, deras… Le chapitre 6, c’est aussi la relative « som » (en man som bor i Malmö) et le possessif en -s (mormors bok).',

  vocab: [
    { sv: 'en familj', fr: 'une famille' },
    { sv: 'en mormor', fr: 'une grand-mère (maternelle)' },
    { sv: 'en farfar', fr: 'un grand-père (paternel)' },
    { sv: 'en faster', fr: 'une tante (sœur de la mère)' },
    { sv: 'en morbror', fr: 'oncle (frère de la mère)' },
    { sv: 'en farbror', fr: 'oncle (frère du père)' },
    { sv: 'en kusin', fr: 'un cousin, une cousine' },
    { sv: 'ett syskon', fr: 'un frère ou une sœur (fratrie)' },
    { sv: 'ett barnbarn', fr: 'un petit-enfant' },
    { sv: 'en son', fr: 'un fils' },
    { sv: 'en dotter', fr: 'une fille (fille de quelqu’un)' },
    { sv: 'släkt', fr: 'la parenté, les parents' },
    { sv: 'er', fr: 'votre, vos (pluriel)' },
    { sv: 'gift', fr: 'marié, mariée' },
    { sv: 'ogift', fr: 'célibataire (non marié)' },
    { sv: 'en sambo', fr: 'un(e) concubin(e), partenaire' },
    { sv: 'min', fr: 'mon, ma (mot en en)' },
    { sv: 'mitt', fr: 'mon, ma (mot en ett)' },
    { sv: 'mina', fr: 'mes (pluriel)' },
    { sv: 'din', fr: 'ton, ta (mot en en)' },
    { sv: 'hans', fr: 'son, sa (à lui)' },
    { sv: 'hennes', fr: 'son, sa (à elle)' },
    { sv: 'deras', fr: 'leur, leurs (à eux)' },
    { sv: 'vår', fr: 'notre (mot en en)' },
    { sv: 'vårt', fr: 'notre (mot en ett)' },
    { sv: 'som', fr: 'qui, que (pronom relatif)' }
  ],

  grammar: [
    {
      title: 'La famille étendue',
      html: `
<p>Voici l’arbre de la famille suédoise. Note bien : le suédois distingue les côtés maternels et paternels pour les grands-parents et les oncles/tantes.</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th><th>Remarque</th></tr></thead>
  <tbody>
    <tr><td><b>mormor</b> / <b>farfar</b></td><td>grand-mère / grand-père</td><td>mormor = côté mère ; farfar = côté père</td></tr>
    <tr><td><b>faster</b> / <b>morbror</b></td><td>tante / oncle</td><td>côté mère : faster (sœur de mère), morbror (frère de mère)</td></tr>
    <tr><td><b>farbror</b></td><td>oncle</td><td>côté père : farbror (frère du père)</td></tr>
    <tr><td><b>kusin</b></td><td>cousin, cousine</td><td>un seul mot pour les deux</td></tr>
    <tr><td><b>syskon</b></td><td>frère ou sœur</td><td>mot collectif : « Jag har två syskon » (J’ai deux frères/sœurs)</td></tr>
    <tr><td><b>barnbarn</b></td><td>petit-enfant</td><td>son / dotter + barnbarn</td></tr>
  </tbody>
</table>
<p>Utile aussi : <b>gift</b> (marié) / <b>ogift</b> (célibataire) / <b>sambo</b> (concubin). Exemple : <i>Mormor är gift och farfar är också gift.</i> (Grand-mère est mariée et grand-père aussi.)</p>`
    },    {
      title: 'Les adjectifs possessifs',
      html: `
<p>Comme en français, le possessif s’accorde avec le nom possessé (et non avec le possessif !). Deux formes à connaître :</p>
<table class="vocab-table">
  <thead><tr><th>Possessif</th><th>Mot en <b>en</b></th><th>Mot en <b>ett</b></th><th>Pluriel / défini</th></tr></thead>
  <tbody>
    <tr><td>mon/ma (je)</td><td><b>min</b> bok</td><td><b>mitt</b> hus</td><td><b>mina</b> böcker</td></tr>
    <tr><td>ton/ta (tu)</td><td><b>din</b> bok</td><td><b>ditt</b> hus</td><td><b>dina</b> böcker</td></tr>
    <tr><td>son/sa (il)</td><td><b>hans</b> bok</td><td><b>hans</b> hus</td><td><b>hans</b> böcker</td></tr>
    <tr><td>son/sa (elle)</td><td><b>hennes</b> bok</td><td><b>hennes</b> hus</td><td><b>hennes</b> böcker</td></tr>
    <tr><td>notre (nous)</td><td><b>vår</b> bok</td><td><b>vårt</b> hus</td><td><b>våra</b> böcker</td></tr>
    <tr><td>votre (vous, pluriel)</td><td><b>er</b> bok</td><td><b>ert</b> hus</td><td><b>era</b> böcker</td></tr>
    <tr><td>leur (ils)</td><td><b>deras</b> bok</td><td><b>deras</b> hus</td><td><b>deras</b> böcker</td></tr>
  </tbody>
</table>
<p>Retiens : <b>hans</b>, <b>hennes</b> et <b>deras</b> sont <b>invariables</b> (jamais de -t ni de -a). En revanche <b>min, din, vår, er</b> et <b>sin</b> changent selon le genre et le nombre.</p>
<p>Attention aux faux-amis : « hans bok » = « son livre » à <b>lui</b>, « hennes bok » = « son livre » à <b>elle</b>. Le suédois choisit selon le <b>possesseur</b>, pas selon l’objet !</p>`
    },
    {
      title: '« sin » vs « hans/hennes » : le piège classique',
      html: `
<p><b>sin</b> (et ses formes <b>sitt</b>, <b>sina</b>) renvoie au <b>sujet de la phrase</b>. <b>Hans/hennes/deras</b> renvoie à une <b>autre personne</b>.</p>
<table class="vocab-table">
  <thead><tr><th>Phrase</th><th>Explication</th></tr></thead>
  <tbody>
    <tr><td><i>Hon tvättar <b>sin</b> bil.</i></td><td>Elle lave <b>sa propre</b> voiture (à elle, sujet = elle)</td></tr>
    <tr><td><i>Hon tvättar <b>hans</b> bil.</i></td><td>Elle lave <b>sa</b> voiture (à lui, une autre personne)</td></tr>
    <tr><td><i>Jag älskar <b>min</b> familj.</i></td><td>J’aime <b>ma</b> famille (le possessif = sujet « jag » → min)</td></tr>
    <tr><td><i>De gillar <b>sitt</b> hus.</i></td><td>Ils aiment <b>leur</b> maison (à eux-mêmes → « sitt » avec ett-ord)</td></tr>
  </tbody>
</table>
<p>Astuce : si le possessif désigne la même personne que le sujet → <b>sin/sitt/sina</b>. Sinon → <b>hans/hennes/deras</b>. Formes : <b>sin</b> (en-ord), <b>sitt</b> (ett-ord), <b>sina</b> (pluriel/défini).</p>`
    },
    {
      title: 'La relative « som »',
      html: `
<p>Le pronom relatif <b>som</b> (= « qui / que ») relie deux phrases. Contrairement au français (« qui » / « que »), <b>som</b> est le même dans les deux cas, et le verbe qui suit reste à sa place normale :</p>
<ul>
  <li><i>En man <b>som</b> bor i Malmö.</i> (Un homme <b>qui</b> habite à Malmö.)</li>
  <li><i>En bok <b>som</b> jag gillar.</i> (Un livre <b>que</b> j’aime.)</li>
  <li><i>Min mormor, <b>som</b> är 80 år, bor i Stockholm.</i> (Ma grand-mère, <b>qui</b> a 80 ans, habite à Stockholm.)</li>
  <li><i>Kvinnorna <b>som</b> jobbar här är snälla.</i> (Les femmes <b>qui</b> travaillent ici sont gentilles.)</li>
</ul>
<p>Ordre des mots : dans la proposition relative, le verbe vient <b>après</b> « som » (som bor, som gillar, som jobbar) — comme dans une question en suédois standard.</p>`
    },
    {
      title: 'Le possessif en -s',
      html: `
<p>Pour dire « à quelqu’un » (possession), on ajoute <b>-s</b> directement au nom, <b>sans apostrophe</b> :</p>
<ul>
  <li><i>mormor<b>s</b> bok</i> (le livre de grand-mère)</li>
  <li><i>far<b>s</b> bil</i> (la voiture de père)</li>
  <li><i>kusin<b>s</b> cykel</i> (le vélo du cousin)</li>
</ul>
<p>Le -s s’ajoute au nom qui <b>possède</b> : « mormors bok » (le livre de grand-mère), « flickans bok » (le livre de la fille), « fars bil » (la voiture de père). On ne met <b>jamais d’apostrophe</b> en suédois.</p>
<p>Formes utiles au pluriel : <i>killar<b>nas</b> hus</i> (les maisons des garçons), <i>barnen<b>s</b> leksaker</i> (les jouets des enfants), <i>föräldrarn<b>as</b> bil</i> (la voiture des parents). Pour ce niveau, retiens surtout la règle de base : <b>nom singulier + s</b> (mormors, fars, mors, mosters).</p>
<p>Exemples utiles : <i>mormors telefon</i> (le téléphone de grand-mère), <i>faderns bil</i> (la voiture du père), <i>barnens leksaker</i> (les jouets des enfants).</p>`
    },
    {
      title: 'Poser des questions sur la famille',
      html: `
<p>Quelques questions et réponses typiques pour parler de sa famille :</p>
<table class="vocab-table">
  <thead><tr><th>Question</th><th>Réponse type</th></tr></thead>
  <tbody>
    <tr><td><b>Hur många syskon har du?</b> (Combien de frères/sœurs as-tu ?)</td><td><i>Jag har två syskon.</i></td></tr>
    <tr><td><b>Är du gift?</b> (Es-tu marié·e ?)</td><td><i>Nej, jag är ogift.</i> / <i>Ja, jag är gift.</i></td></tr>
    <tr><td><b>Har du några barn?</b> (As-tu des enfants ?)</td><td><i>Ja, jag har en son och en dotter.</i></td></tr>
    <tr><td><b>Vad heter din mormor?</b> (Comment s’appelle ta grand-mère ?)</td><td><i>Hon heter Ingrid.</i></td></tr>
    <tr><td><b>Bor du nära dina föräldrar?</b> (Habites-tu près de tes parents ?)</td><td><i>Ja, jag bor i samma stad.</i></td></tr>
  </tbody>
</table>
<p>Rappel : « heter » (s’appeler) est <b>invariable</b> — jamais « heter heter » ni « heters » ! Et le verbe vient en deuxième position : « Hur många syskon <b>har</b> du ? ».</p>`
    }
  ],

  exercises: [
    {
      id: 'm06-1', type: 'qcm',
      prompt: 'Comment dire « ma grand-mère (côté mère) » ?',
      options: ['min morfar', 'min mormor', 'min farfar', 'min faster'],
      answer: 1,
      speakText: 'Min mormor.',
      explain: '« mormor » = grand-mère côté mère ; « farfar » = grand-père côté père. Possessif « min » (mot en en).'
    },
    {
      id: 'm06-2', type: 'qcm',
      prompt: 'Comment dire « son livre » (à elle) ?',
      options: ['sin bok', 'hans bok', 'hennes bok', 'deras bok'],
      answer: 2,
      speakText: 'Hennes bok.',
      explain: '« hennes » = son/sa (à elle). « hans » = à lui. Le choix dépend du possesseur, pas du livre !'
    },
    {
      id: 'm06-3', type: 'qcm',
      prompt: 'Complète : « Hon älskar ___ man. » (elle aime son propre mari)',
      options: ['hennes', 'hans', 'sin', 'sitt'],
      answer: 2,
      speakText: 'Hon älskar sin man.',
      explain: 'Le possessif renvoie au sujet (« hon ») → « sin ». « sin man » = son propre mari. « hennes man » serait le mari d’une autre femme.'
    },
    {
      id: 'm06-4', type: 'qcm',
      prompt: 'Complète : « En man ___ bor i Malmö. » (un homme qui habite à Malmö)',
      options: ['som', 'att', 'var', 'nar'],
      answer: 0,
      speakText: 'En man som bor i Malmö.',
      explain: 'Pronom relatif « som » (= qui/que), invariable : « En man som bor i Malmö ».'
    },
    {
      id: 'm06-5', type: 'qcm',
      prompt: 'Comment dire « notre maison » (ett hus) ?',
      options: ['vår hus', 'våra hus', 'vart hus', 'vårt hus'],
      answer: 3,
      speakText: 'Vårt hus.',
      explain: '« hus » est un mot en ett → possessif « vårt ». En-ord : « vår bok », pluriel : « våra böcker ».'
    },
    {
      id: 'm06-6', type: 'qcm',
      prompt: 'Comment dire « le livre de grand-mère » ?',
      options: ['mormor bok', 'mormors boks', 'mormors bok', 'mormors'],
      answer: 2,
      speakText: 'Mormors bok.',
      explain: 'Possessif en -s sans apostrophe : « mormors bok ». Le -s s’ajoute au nom qui possède.'
    },
    {
      id: 'm06-7', type: 'qcm',
      prompt: 'Comment dire « sa voiture » (à lui) ?',
      options: ['hennes bil', 'sin bil', 'hans bil', 'hanss bil'],
      answer: 2,
      speakText: 'Hans bil.',
      explain: '« hans » = à lui. Attention : « sin bil » = sa propre voiture (à elle/lui, sujet de la phrase).'
    },
    {
      id: 'm06-8', type: 'qcm',
      prompt: 'Comment dire « vos livres » (à vous, pluriel) ?',
      options: ['ert böcker', 'era böcker', 'er böcker', 'eras böcker'],
      answer: 1,
      speakText: 'Era böcker.',
      explain: '« er » (votre, pluriel) : en-ord « er bok », ett-ord « ert hus », pluriel « era böcker ».'
    },
    {
      id: 'm06-9', type: 'match',
      prompt: 'Associe les membres de la famille et leur traduction.',
      pairs: [
        ['en mormor', 'une grand-mère'],
        ['en farfar', 'un grand-père'],
        ['en kusin', 'un cousin, une cousine'],
        ['ett syskon', 'un frère ou une sœur'],
        ['ett barnbarn', 'un petit-enfant'],
        ['en make', 'un mari']
      ]
    },
    {
      id: 'm06-10', type: 'match',
      prompt: 'Associe les possessifs et leur traduction.',
      pairs: [
        ['min', 'mon, ma'],
        ['din', 'ton, ta'],
        ['hans', 'son (à lui)'],
        ['hennes', 'son (à elle)'],
        ['vår', 'notre'],
        ['deras', 'leur']
      ]
    },
    {
      id: 'm06-11', type: 'match',
      prompt: 'Associe les formes du possessif « min ».',
      pairs: [
        ['min', 'en-ord (min bok)'],
        ['mitt', 'ett-ord (mitt hus)'],
        ['mina', 'pluriel (mina böcker)'],
        ['din', 'en-ord (din bok)'],
        ['ditt', 'ett-ord (ditt hus)'],
        ['dina', 'pluriel (dina böcker)']
      ]
    },
    {
      id: 'm06-12', type: 'match',
      prompt: 'Associe les expressions et leur traduction.',
      pairs: [
        ['mormors bok', 'le livre de grand-mère'],
        ['barnens leksaker', 'les jouets des enfants'],
        ['en man som sjunger', 'un homme qui chante'],
        ['min faster', 'ma tante'],
        ['hon är ogift', 'elle n’est pas mariée'],
        ['vi bor nära', 'nous habitons près de']
      ]
    },
    {
      id: 'm06-13', type: 'fill',
      prompt: 'Complète : « Hon älskar ___ man. » (son propre mari)',
      word: 'sin',
      bank: ['sin', 'hennes', 'hans', 'sitt'],
      explain: 'Possessif réfléchi « sin » quand il renvoie au sujet (« hon ») : « Hon älskar sin man » (en-ord).'
    },
    {
      id: 'm06-14', type: 'fill',
      prompt: 'Complète : « Vi gillar ___ hus. » (notre maison — ett hus)',
      word: 'vårt',
      bank: ['vårt', 'vår', 'våra', 'ert'],
      explain: '« hus » est un mot en ett → « vårt hus ». « vår » serait pour un mot en en, « våra » pour le pluriel.'
    },
    {
      id: 'm06-15', type: 'fill',
      prompt: 'Complète : « En flicka ___ sjunger heter Elsa. »',
      word: 'som',
      bank: ['som', 'att', 'var', 'och'],
      explain: 'Pronom relatif « som » (= qui) : « En flicka som sjunger » (Une fille qui chante).'
    },
    {
      id: 'm06-16', type: 'fill',
      prompt: 'Complète : « ___ (min) far heter Karl. » (son père)',
      word: 'Hans',
      bank: ['Hans', 'Hennes', 'Deras', 'Sin'],
      explain: '« Hans » = son (à lui). « Hans far heter Karl » (Son père s’appelle Karl). Majuscule en début de phrase.'
    },
    {
      id: 'm06-17', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Min mormor bor i Stockholm.',
      options: [
        'Min mormor bor i Stockholm.',
        'Min morfar bor i Stockholm.',
        'Min mormor bor i Malmö.',
        'Min faster bor i Stockholm.'
      ],
      answer: 0,
      explain: '« Min mormor » (ma grand-mère) — « mormor » = côté mère, « morfar » = côté père. Et « i Stockholm » (sans préposition).'
    },
    {
      id: 'm06-18', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Hon har två syskon, en bror och en syster.',
      options: [
        'Hon har två syskon, en bror och en syster.',
        'Han har två syskon, en bror och en syster.',
        'Hon har två syskon, en morbror och en syster.',
        'Hon har två syskon, en bror och en dotter.'
      ],
      answer: 0,
      explain: '« Hon har två syskon » (Elle a deux frères/sœurs) — « syskon » est collectif, puis la précision : « en bror och en syster ».'
    },
    {
      id: 'm06-19', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Vi gillar våra kusiner i Göteborg.',
      options: [
        'Vi gillar vår kusin i Göteborg.',
        'Vi gillar våra kusiner i Göteborg.',
        'Vi gillar era kusiner i Göteborg.',
        'Vi gillar våra kusi i Göteborg.'
      ],
      answer: 1,
      explain: '« våra kusiner » — pluriel (kusiner) → possessif pluriel « våra » (en-ord). « vår » serait singulier.'
    },
    {
      id: 'm06-20', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Mormors bok ligger på bordet.',
      options: [
        'Mormor bok ligger på bordet.',
        'Mormors bok ligger på bordet.',
        'Mormors bock ligger på bordet.',
        'Mormors böcker ligger på bordet.'
      ],
      answer: 1,
      explain: '« Mormors bok » (le livre de grand-mère) — possessif en -s sans apostrophe. « Mormors » reste au singulier ici.'
    },
    {
      id: 'm06-21', type: 'dictee',
      prompt: 'Écoute et écris le mot : « barnbarn » (8 lettres).',
      text: 'barnbarn',
      explain: 'B-A-R-N-B-A-R-N — « barnbarn » (petit-enfant). Mot composé : barn + barn. Attention au -rn final.'
    },
    {
      id: 'm06-22', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Hon har en dotter. » (5 mots)',
      text: 'Hon har en dotter.',
      accept: ['Hon har en dotter'],
      explain: '« Hon har en dotter » (Elle a une fille). « dotter » se prononce « doter » avec un t final doux.'
    },
    {
      id: 'm06-23', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Vi bor nära vår mormor. » (6 mots)',
      text: 'Vi bor nära vår mormor.',
      accept: ['Vi bor nara var mormor.'],
      explain: '« Vi bor nära vår mormor » (Nous habitons près de notre grand-mère). « nära » = près de, « vår mormor » = notre grand-mère.'
    },
    {
      id: 'm06-24', type: 'translate',
      fr: 'J’ai deux sœurs et un frère.',
      answer: 'Jag har två systrar och en bror.',
      accept: ['Jag har tva systrar och en bror.'],
      speakText: 'Jag har två systrar och en bror.',
      explain: '« en syster » (une sœur) → pluriel « systrar » ; « en bror » (un frère). « Jag har » + nombre + nom.'
    },
    {
      id: 'm06-25', type: 'translate',
      fr: 'Sa voiture (à elle) est rouge.',
      answer: 'Hennes bil är röd.',
      accept: ['Hennes bil ar rod.', 'Hennes bil är rod.'],
      speakText: 'Hennes bil är röd.',
      explain: '« hennes bil » = sa voiture (à elle). Adjectif : « bil » est en-ord → « röd » (base), pas de -t.'
    },
    {
      id: 'm06-26', type: 'translate',
      fr: 'La fille qui chante est ma cousine.',
      answer: 'Flickan som sjunger är min kusin.',
      accept: ['Flickan som sjunger ar min kusin.'],
      speakText: 'Flickan som sjunger är min kusin.',
      explain: 'Relative « som » + verbe : « Flickan som sjunger » (la fille qui chante). « min kusin » (en-ord).'
    },
    {
      id: 'm06-27', type: 'translate',
      fr: 'Les jouets des enfants sont dans le garage.',
      answer: 'Barnens leksaker är i garaget.',
      accept: ['Barnens leksaker ar i garaget.', 'Barnens leksakar är i garaget.'],
      speakText: 'Barnens leksaker är i garaget.',
      explain: '« barnens leksaker » — pluriel défini « barnen » + -s (sans apostrophe). « leksaker » = jouets.'
    }
  ]
};
