/* ============================================================
   Module 4 — Le futur avec « ska »  [Rivstart Kapitel 4]
   ============================================================ */
window.Module04 = {
  id: '4',
  title: 'Le futur avec « ska »',
  intro: 'Exprimer ses projets et ses intentions : « jag ska resa » (je vais voyager). Le mot-clé du chapitre 4, c’est l’auxiliaire « ska » suivi de l’infinitif — et la règle d’ordre des mots V2 qui va avec. À la fin du module, tu sauras aussi dire ce que tu veux, ce que tu peux et ce que tu dois.',

  vocab: [
    { sv: 'imorgon', fr: 'demain' },
    { sv: 'i kväll', fr: 'ce soir' },
    { sv: 'i helgen', fr: 'ce week-end' },
    { sv: 'i morse', fr: 'en matinée (aujourd’hui)' },
    { sv: 'nästa vecka', fr: 'la semaine prochaine' },
    { sv: 'nästa år', fr: 'l’année prochaine' },
    { sv: 'att resa', fr: 'voyager' },
    { sv: 'att plugga', fr: 'étudier, réviser' },
    { sv: 'att köpa', fr: 'acheter' },
    { sv: 'att träffa', fr: 'rencontrer, rejoindre' },
    { sv: 'att börja', fr: 'commencer' },
    { sv: 'att sluta', fr: 'finir, arrêter' },
    { sv: 'att jobba', fr: 'travailler' },
    { sv: 'framtid', fr: 'avenir' },
    { sv: 'planer', fr: 'plans (pluriel)' },
    { sv: 'ska', fr: '(auxiliaire du futur) vais, va, allons…' },
    { sv: 'vill', fr: 'veut, veux (verbe vill = vouloir)' },
    { sv: 'kan', fr: 'peut, peux (verbe kan = pouvoir)' },
    { sv: 'måste', fr: 'doit, dois (obligation)' },
    { sv: 'en helg', fr: 'un week-end' },
    { sv: 'en vecka', fr: 'une semaine' },
    { sv: 'ett år', fr: 'un an' },
    { sv: 'en morgon', fr: 'un matin' },
    { sv: 'bio', fr: 'cinéma (på bio = au cinéma)' },
    { sv: 'fika', fr: 'prendre le fika (pause café + gâteau)' }
  ],

  grammar: [
    {
      title: '« ska » + infinitif : le futur',
      html: `
<p>Pour parler du futur — ce que tu vas faire, tes projets et intentions — utilise <b>ska</b> + un verbe à l’<b>infinitif</b> (sans « att ») :</p>
<table class="vocab-table">
  <thead><tr><th>Pronom</th><th>ska</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td>jag</td><td>ska</td><td><i>Jag ska resa.</i> (Je vais voyager.)</td></tr>
    <tr><td>du</td><td>ska</td><td><i>Du ska plugga.</i> (Tu vas étudier.)</td></tr>
    <tr><td>han / hon</td><td>ska</td><td><i>Hon ska köpa en biljett.</i> (Elle va acheter un billet.)</td></tr>
    <tr><td>vi / de</td><td>ska</td><td><i>Vi ska träffa Maurice.</i> (Nous allons retrouver Maurice.)</td></tr>
  </tbody>
</table>
<p>Excellent point : <b>ska ne change jamais !</b> Même forme pour toutes les personnes — pas de terminaison, contrairement au présent. Et attention : « ska » n’exprime PAS l’obligation. Pour dire « je dois » (obligation), c’est <b>måste</b> (voir plus bas). « Jag ska jobba » = je vais travailler ; « Jag måste jobba » = je dois travailler.</p>`
    },
    {
      title: 'L’ordre des mots : la règle V2',
      html: `
<p>Règle d’or du suédois : le verbe conjugué est toujours <b>en 2ᵉ position</b> (règle V2). Il y a deux ordres possibles, tous deux corrects :</p>
<ul>
  <li><b>Sujet en 1ᵉʳ</b> : <i>Jag ska resa i morgon.</i> (Je vais voyager demain.)</li>
  <li><b>Complément en 1ᵉʳ → inversion</b> : <i>I morgon <b>ska jag</b> resa.</i> (Demain, je vais voyager.)</li>
</ul>
<p>Quand tu commences la phrase par un complément de temps (imorgon, i kväll, nästa vecka…), le sujet <b>passe après le verbe</b> : « I morgon ska <b>jag</b> resa » — jamais « I morgon jag ska resa ». C’est la même inversion que dans les questions (Kommer du ?).</p>
<p>Et le verbe principal reste à la fin, à l’infinitif : <i>I helgen ska vi <b>resa</b> till Malmö.</i> (Ce week-end, nous allons voyager à Malmö.)</p>`
    },
    {
      title: 'La négation : inte',
      html: `
<p><b>inte</b> se place toujours <b>après le verbe conjugué</b> — ici, après « ska » :</p>
<ul>
  <li><i>Jag ska <b>inte</b> jobba i morgon.</i> (Je ne vais pas travailler demain.)</li>
  <li><i>Vi ska <b>inte</b> resa i helgen.</i> (Nous n’allons pas voyager ce week-end.)</li>
</ul>
<p>Avec un verbe unique au présent, même règle : <i>Jag jobbar <b>inte</b> i kväll.</i> (Je ne travaille pas ce soir.) Et « inte » ne se place jamais avant le verbe conjugué — contrairement au français où « ne… pas » encadre le verbe.</p>`
    },
    {
      title: 'ska vs vill vs kan vs måste',
      html: `
<p>Quatre auxiliaires très différents — ne pas les confondre :</p>
<table class="vocab-table">
  <thead><tr><th>Mot</th><th>Sens</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>ska</b></td><td> futur / intention (je vais)</td><td><i>Jag ska köpa en biljett.</i> (Je vais acheter un billet.)</td></tr>
    <tr><td><b>vill</b></td><td> vouloir (je veux)</td><td><i>Jag vill sova.</i> (Je veux dormir.)</td></tr>
    <tr><td><b>kan</b></td><td> pouvoir / capacité (je peux, je sais)</td><td><i>Jag kan simma.</i> (Je sais nager.)</td></tr>
    <tr><td><b>måste</b></td><td> obligation (je dois)</td><td><i>Jag måste plugga.</i> (Je dois étudier.)</td></tr>
  </tbody>
</table>
<p>Tous les quatre sont suivis d’un <b>infinitif</b> sans « att », et tous sont invariables (pas de terminaison à la 3ᵉ personne). « Vill », « kan » et « måste » ont cependant leur forme présente : jag vill, du vill / jag kan, du kan / jag måste, du måste.</p>
<p>Astuce : « kan » sert aussi à la politesse — <i>Kan du hjälpa mig?</i> (Peux-tu m’aider ?), <i>Kan jag få en kaffe?</i> (Puis-je avoir un café ?).</p>`
    },
    {
      title: 'Révision : présent et impératif',
      html: `
<p>Petite révision avant d’aller plus loin. Au présent, les verbes réguliers prennent <b>-ar</b> : <i>jag jobbar, du jobbar, han jobbar</i>. Les trois verbes indispensables sont irréguliers :</p>
<table class="vocab-table">
  <thead><tr><th>Infinitif</th><th>Présent</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>vara</b> (être)</td><td>är</td><td><i>Jag är trött.</i> (Je suis fatigué.)</td></tr>
    <tr><td><b>ha</b> (avoir)</td><td>har</td><td><i>Jag har en fråga.</i> (J’ai une question.)</td></tr>
    <tr><td><b>finnas</b> (se trouver)</td><td>finns</td><td><i>Det finns en affär här.</i> (Il y a un magasin ici.)</td></tr>
  </tbody>
</table>
<p>Et l’<b>impératif</b> (l’ordre, le conseil) = la forme de l’infinitif, sans « att » :</p>
<table class="vocab-table">
  <thead><tr><th>Infinitif</th><th>Présent</th><th>Impératif</th></tr></thead>
  <tbody>
    <tr><td>jobba</td><td>jobbar</td><td><b>Jobba!</b> (Travaille !)</td></tr>
    <tr><td>köpa</td><td>köper</td><td><b>Köp!</b> (Achète !)</td></tr>
    <tr><td>göra</td><td>gör</td><td><b>Gör!</b> (Fais !)</td></tr>
    <tr><td>gå</td><td>går</td><td><b>Gå!</b> (Va / marche !)</td></tr>
    <tr><td>komma</td><td>kommer</td><td><b>Kom!</b> (Viens !)</td></tr>
    <tr><td>ta</td><td>tar</td><td><b>Ta!</b> (Prends !)</td></tr>
    <tr><td>lyssna</td><td>lyssnar</td><td><b>Lyssna!</b> (Écoute !)</td></tr>
    <tr><td>hjälpa</td><td>hjälper</td><td><b>Hjälp!</b> (Aide !)</td></tr>
  </tbody>
</table>`
    },
    {
      title: 'Les expressions de temps',
      html: `
<p>En suédois, ces expressions de temps se disent <b>sans préposition</b> — ne dis jamais « i imorgon » ou « på nästa vecka » :</p>
<ul>
  <li><b>i dag</b> (aujourd’hui) — <b>i morse</b> (en matinée, quand nous sommes encore le matin) — <b>i kväll</b> (ce soir) — <b>i natt</b> (ce soir / cette nuit)</li>
  <li><b>imorgon</b> (demain) — <b>i morgon</b> (demain matin)</li>
  <li><b>i helgen</b> (ce week-end) — <b>i veckan</b> (cette semaine)</li>
  <li><b>nästa vecka</b> (la semaine prochaine) — <b>nästa år</b> (l’année prochaine)</li>
  <li><b>förra vecka</b> (la semaine dernière) — <b>i förrgår</b> (avant-hier) — <b>i år</b> (cette année)</li>
</ul>
<p>Piège classique : <b>i morse</b> = en matinée (aujourd’hui, quand nous sommes encore le matin), alors que <b>i morgon</b> = demain matin. Et souviens-toi : <b>imorgon</b> s’écrit en un seul mot.</p>`
    }
  ],

  exercises: [
    {
      id: 'm04-1', type: 'qcm',
      prompt: 'Comment dire « Je vais voyager la semaine prochaine » ?',
      options: ['Jag ska resa nästa vecka.', 'Jag ska rest nästa vecka.', 'Jag reste nästa vecka.', 'Jag kan resa nästa år.'],
      answer: 0,
      speakText: 'Jag ska resa nästa vecka.',
      explain: '« ska » + infinitif « resa » (voyager). « nästa vecka » = la semaine prochaine, sans préposition.'
    },
    {
      id: 'm04-2', type: 'qcm',
      prompt: 'Complète : « Hon ___ jobba i morgon. » (futur)',
      options: ['skal', 'skar', 'ska', 'säga'],
      answer: 2,
      speakText: 'Hon ska jobba i morgon.',
      explain: '« ska » est invariable : même forme pour toutes les personnes. Jamais « skal » ou « skar ».'
    },
    {
      id: 'm04-3', type: 'qcm',
      prompt: 'Quelle phrase respecte la règle V2 (verbe en 2ᵉ position) ?',
      options: ['I morgon jag ska resa.', 'I morgon ska jag resa.', 'I morgon ska resa jag.', 'Jag i morgon ska resa.'],
      answer: 1,
      speakText: 'I morgon ska jag resa.',
      explain: 'Complément de temps en 1ʳᵉ position → inversion : « ska jag ». Le verbe conjugué reste toujours en 2ᵉ position.'
    },
    {
      id: 'm04-4', type: 'qcm',
      prompt: 'Comment dire « Je ne vais pas travailler demain » ?',
      options: ['Jag inte ska jobba i morgon.', 'Jag ska jobba inte i morgon.', 'Inte jag ska jobba i morgon.', 'Jag ska inte jobba i morgon.'],
      answer: 3,
      speakText: 'Jag ska inte jobba i morgon.',
      explain: '« inte » se place après le verbe conjugué (« ska »), jamais avant ni après l’infinitif.'
    },
    {
      id: 'm04-5', type: 'qcm',
      prompt: 'Quelle traduction pour « Je dois étudier ce soir » (obligation) ?',
      options: ['Jag måste plugga i kväll.', 'Jag ska plugga i kväll.', 'Jag vill plugga i kväll.', 'Jag kan plugga i kväll.'],
      answer: 0,
      speakText: 'Jag måste plugga i kväll.',
      explain: 'Obligation = « måste ». « ska » = futur, « vill » = vouloir, « kan » = pouvoir.'
    },
    {
      id: 'm04-6', type: 'qcm',
      prompt: 'Quelle traduction pour « Il veut acheter un billet » ?',
      options: ['Han kan köpa en biljett.', 'Han ska köpa en biljett.', 'Han vill köpa en biljett.', 'Han måste köpa en biljett.'],
      answer: 2,
      speakText: 'Han vill köpa en biljett.',
      explain: 'Vouloir = « vill » + infinitif. Tous les modaux sont suivis de l’infinitif sans « att ».'
    },
    {
      id: 'm04-7', type: 'qcm',
      prompt: 'Quelle traduction pour « Je sais cuisiner » (capacité) ?',
      options: ['Jag vill laga mat.', 'Jag kan laga mat.', 'Jag ska laga mat.', 'Jag måste laga mat.'],
      answer: 1,
      speakText: 'Jag kan laga mat.',
      explain: 'Capacité = « kan ». « kan » sert aussi la politesse : « Kan du hjälpa mig ? » (Peux-tu m’aider ?).'
    },
    {
      id: 'm04-8', type: 'qcm',
      prompt: 'Comment dire « la semaine prochaine » ?',
      options: ['i vecka', 'nästa veckan', 'förra vecka', 'nästa vecka'],
      answer: 3,
      explain: '« nästa vecka » = la semaine prochaine. « förra vecka » = la semaine dernière. Pas de « -n » final, pas de préposition.'
    },
    {
      id: 'm04-9', type: 'match',
      prompt: 'Associe les mots suédois et français.',
      pairs: [
        ['imorgon', 'demain'],
        ['i kväll', 'ce soir'],
        ['i helgen', 'ce week-end'],
        ['att resa', 'voyager'],
        ['att köpa', 'acheter'],
        ['att träffa', 'rencontrer']
      ]
    },
    {
      id: 'm04-10', type: 'match',
      prompt: 'Associe les auxiliaires et leur sens.',
      pairs: [
        ['ska', 'vais (futur)'],
        ['vill', 'veut'],
        ['kan', 'peut / sais'],
        ['måste', 'doit'],
        ['är', 'est'],
        ['finns', 'se trouve / il y a']
      ]
    },
    {
      id: 'm04-11', type: 'match',
      prompt: 'Associe les expressions de temps.',
      pairs: [
        ['i dag', "aujourd'hui"],
        ['i morse', 'en matinée'],
        ['i morgon', 'demain matin'],
        ['i natt', 'cette nuit'],
        ['nästa år', "l'année prochaine"],
        ['i förrgår', "avant-hier"]
      ]
    },
    {
      id: 'm04-12', type: 'match',
      prompt: 'Associe les verbes et leurs traductions.',
      pairs: [
        ['att jobba', 'travailler'],
        ['att sova', 'dormir'],
        ['att simma', 'nager'],
        ['att laga mat', 'faire la cuisine'],
        ['att plugga', 'étudier'],
        ['att hjälpa', 'aider']
      ]
    },
    {
      id: 'm04-13', type: 'fill',
      prompt: 'Complète : « Jag ___ resa till Malmö i morgon. » (futur)',
      word: 'ska',
      bank: ['ska', 'skal', 'skar', 'säger'],
      explain: '« ska » + infinitif = futur. « ska » est invariable, jamais « skal » ou « skar ».'
    },
    {
      id: 'm04-14', type: 'fill',
      prompt: 'Complète : « I kväll ___ jag se på tv. » (règle V2)',
      word: 'ska',
      bank: ['ska', 'jag', 'är', 'kan'],
      explain: 'Complément « I kväll » en 1ʳᵉ position → inversion : verbe « ska » en 2ᵉ, puis le sujet « jag ».'
    },
    {
      id: 'm04-15', type: 'fill',
      prompt: 'Complète : « Vi ska ___ jobba i helgen. » (négation)',
      word: 'inte',
      bank: ['inte', 'aldrig', 'ingenting', 'ingen'],
      explain: '« inte » se place après le verbe conjugué « ska » : « Vi ska inte jobba » (Nous n’allons pas travailler ce week-end).'
    },
    {
      id: 'm04-16', type: 'fill',
      prompt: 'Complète : « Jag ___ plugga imorgon, prov på fredag. » (devoir)',
      word: 'måste',
      bank: ['måste', 'ska', 'vill', 'kan'],
      explain: 'Obligation / devoir = « måste ». Les trois autres changent le sens (futur, vouloir, pouvoir).'
    },
    {
      id: 'm04-17', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Jag ska resa till Norge i sommar.',
      options: [
        'Jag ska resa till Norge i sommar.',
        'Jag reste till Norge i sommar.',
        'Jag vill resa till Norge i mars.',
        'Jag kan resa till Norge i höst.'
      ],
      answer: 0,
      explain: '« ska resa » = futur (je vais voyager). « i sommar » = cet été. Écoute bien la différence entre ska / reste / vill / kan.'
    },
    {
      id: 'm04-18', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'I morgon ska jag plugga svenska.',
      options: [
        'I morgon jag ska plugga svenska.',
        'I morgon ska jag plugga svenska.',
        'I morse ska jag plugga svenska.',
        'Imorgon ska jag plugget svenska.'
      ],
      answer: 1,
      explain: 'Règle V2 : « I morgon » (demain matin) en 1ʳᵉ position → inversion « ska jag ». Ne confonds pas « i morgon » (demain matin) et « i morse » (en matinée).'
    },
    {
      id: 'm04-19', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Vi ska inte jobba i helgen.',
      options: [
        'Vi inte ska jobba i helgen.',
        'Vi ska jobba inte i helgen.',
        'Vi ska inte jobba i helgen.',
        'Vi ska jobba i helgen inte.'
      ],
      answer: 2,
      explain: '« inte » se place toujours après le verbe conjugué « ska ». La négation reste collée après l’auxiliaire.'
    },
    {
      id: 'm04-20', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Kan du hjälpa mig att bära väskan?',
      options: [
        'Vill du hjälpa mig att bära väskan?',
        'Ska du hjälpa mig att bära väskan?',
        'Måste du hjälpa mig att bära väskan?',
        'Kan du hjälpa mig att bära väskan?'
      ],
      answer: 3,
      explain: '« Kan du hjälpa mig ? » = Peux-tu m’aider ? « kan » ici exprime la politesse, pas la capacité. « att bära väskan » = porter le sac.'
    },
    {
      id: 'm04-21', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Jag ska plugga svenska. » (4 mots)',
      text: 'Jag ska plugga svenska.',
      explain: '« Jag ska plugga svenska » — « ska » + infinitif « plugga » (étudier). Attention : « plugga » avec deux g, et « svenska » avec un seul v.'
    },
    {
      id: 'm04-22', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Vi ska resa i helgen. » (5 mots)',
      text: 'Vi ska resa i helgen.',
      explain: '« Vi ska resa i helgen » — « i helgen » (ce week-end), sans préposition. « resa » = voyager (infinitif), pas « reste » (passé).'
    },
    {
      id: 'm04-23', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « I morgon ska jag jobba. » (6 mots)',
      text: 'I morgon ska jag jobba.',
      accept: ['Imorgon ska jag jobba.'],
      explain: '« I morgon ska jag jobba » — règle V2 : complément en 1ʳᵉ position, puis « ska jag » en 2ᵉ. Ne confonds pas « i morgon » (demain matin) avec « i morse » (en matinée).'
    },
    {
      id: 'm04-24', type: 'translate',
      fr: 'Je vais étudier le suédois demain.',
      answer: 'Jag ska plugga svenska imorgon.',
      accept: ['Jag ska plugga svenska i morgon.'],
      speakText: 'Jag ska plugga svenska imorgon.',
      explain: '« ska » + infinitif « plugga » = futur. « imorgon » = demain, sans préposition. L’ordre normal : sujet, ska, infinitif, complément.'
    },
    {
      id: 'm04-25', type: 'translate',
      fr: 'Ce week-end, nous allons voyager à Malmö.',
      answer: 'I helgen ska vi resa till Malmö.',
      accept: ['I helgen ska vi resa till Malmö.', 'Vi ska resa till Malmö i helgen.'],
      speakText: 'I helgen ska vi resa till Malmö.',
      explain: 'Complément « I helgen » en 1ʳᵉ position → inversion « ska vi ». « resa till Malmö » = voyager à Malmö (till + ville).'
    },
    {
      id: 'm04-26', type: 'translate',
      fr: 'Elle ne veut pas acheter de billet.',
      answer: 'Hon vill inte köpa en biljett.',
      accept: ['Hon vill inte köpa biljetter.', 'Hon vill inte köpa någon biljett.'],
      speakText: 'Hon vill inte köpa en biljett.',
      explain: '« vill » (vouloir) + « inte » après le verbe conjugué + infinitif « köpa ». « en biljett » = un billet.'
    },
    {
      id: 'm04-27', type: 'translate',
      fr: 'Tu dois finir tes devoirs ce soir.',
      answer: 'Du måste göra dina läxor i kväll.',
      accept: ['Du måste göra läxorna i kväll.', 'Du måste göra läxan i kväll.'],
      speakText: 'Du måste göra dina läxor i kväll.',
      explain: 'Obligation = « måste » + infinitif « göra ». « läxor » = les devoirs (pluriel de « en läxa »). « i kväll » = ce soir, sans préposition.'
    }
  ]
};
