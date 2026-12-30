/* ============================================================
   Module 01 — Salutations & présentation (Kapitel 1)
   ============================================================ */
window.Module01 = {
  id: '1',
  title: 'Salutations & présentation',
  intro: 'Premier contact : saluer, se présenter, dire d’où l’on vient et ce qu’on fait. L’équivalent du Kapitel 1 de Rivstart A1+A2.',

  vocab: [
    { sv: 'hej', fr: 'salut' },
    { sv: 'god morgon', fr: 'bonjour (le matin)' },
    { sv: 'god kväll', fr: 'bonsoir' },
    { sv: 'god natt', fr: 'bonne nuit' },
    { sv: 'tack så mycket', fr: 'merci beaucoup' },
    { sv: 'varsågod', fr: 'de rien, je t’en prie' },
    { sv: 'ursäkta', fr: 'excusez-moi (pour attirer l’attention)' },
    { sv: 'förlåt', fr: 'pardon (s’excuser)' },
    { sv: 'hej då', fr: 'au revoir' },
    { sv: 'vi ses', fr: 'à bientôt (on se voit)' },
    { sv: 'välkommen', fr: 'bienvenue' },
    { sv: 'namn', fr: 'nom' },
    { sv: 'heter', fr: 's’appeler (heter)' },
    { sv: 'kommer från', fr: 'venir de (komma från)' },
    { sv: 'bor i', fr: 'habiter à (bo i)' },
    { sv: 'talar', fr: 'parle (talar)' },
    { sv: 'svenska', fr: 'le suédois (la langue)' },
    { sv: 'franska', fr: 'le français (la langue)' },
    { sv: 'engelska', fr: 'l’anglais (la langue)' },
    { sv: 'Sverige', fr: 'la Suède' },
    { sv: 'Frankrike', fr: 'la France' },
    { sv: 'Turkiet', fr: 'la Turquie' },
    { sv: 'Brasilien', fr: 'le Brésil' },
    { sv: 'Japan', fr: 'le Japon' },
    { sv: 'lärare', fr: 'enseignant(e)' },
    { sv: 'läkare', fr: 'médecin' },
  ],

  grammar: [
    {
      title: 'Saluer et prendre congé',
      html: `
  <p>Les salutations de base, selon le moment de la journée :</p>
  <table class="vocab-table">
    <thead><tr><th>Suédois</th><th>Français</th><th>Quand ?</th></tr></thead>
    <tbody>
      <tr><td><b>Hej!</b></td><td>salut</td><td>tout le moment, familier</td></tr>
      <tr><td><b>God morgon!</b></td><td>bonjour</td><td>le matin</td></tr>
      <tr><td><b>God kväll!</b></td><td>bonsoir</td><td>le soir</td></tr>
      <tr><td><b>God natt!</b></td><td>bonne nuit</td><td>avant de dormir</td></tr>
      <tr><td><b>Hej då!</b></td><td>au revoir</td><td>en partant</td></tr>
      <tr><td><b>Vi ses!</b></td><td>à bientôt !</td><td>congé amical</td></tr>
    </tbody>
  </table>
  <p>Les formules polies : <em>tack</em> (merci), <em>tack så mycket</em> (merci beaucoup), <em>varsågod</em> (de rien), <em>ursäkta</em> (excusez-moi, pour attirer l’attention ou passer), <em>förlåt</em> (pardon, pour s’excuser), <em>välkommen</em> (bienvenue).</p>`
    },
    {
      title: 'Se présenter : heter',
      html: `
  <p>Le verbe <strong>heter</strong> (s’appeler) est invariable : il ne prend JAMAIS de terminaison, quelle que soit la personne :</p>
  <ul>
    <li><em>Jag heter Marie.</em> (Je m’appelle Marie.)</li>
    <li><em>Vad heter du?</em> (Comment t’appelles-tu ?)</li>
    <li><em>Han heter Erik.</em> (Il s’appelle Erik.)</li>
  </ul>
  <p>Pour compléter sa présentation :</p>
  <ul>
    <li><em>Jag kommer från Frankrike.</em> (Je viens de France.)</li>
    <li><em>Jag bor i Paris.</em> (J’habite à Paris.)</li>
    <li><em>Jag är lärare.</em> (Je suis enseignant.)</li>
  </ul>
  <p>💡 En arrivant quelque part, on dit : <em>Trevligt att träffas!</em> (Ravi de vous rencontrer !)</p>`
    },
    {
      title: 'Les mots interrogatifs',
      html: `
  <table class="vocab-table">
    <thead><tr><th>Mot</th><th>Français</th><th>Exemple</th></tr></thead>
    <tbody>
      <tr><td><b>vad</b></td><td>que, quoi</td><td>Vad heter du?</td></tr>
      <tr><td><b>vem</b></td><td>qui</td><td>Vem är du?</td></tr>
      <tr><td><b>var</b></td><td>où (position)</td><td>Var bor du?</td></tr>
      <tr><td><b>vart</b></td><td>où (direction)</td><td>Vart åker du?</td></tr>
      <tr><td><b>hur</b></td><td>comment</td><td>Hur mår du?</td></tr>
      <tr><td><b>när</b></td><td>quand</td><td>När kommer du?</td></tr>
      <tr><td><b>varför</b></td><td>pourquoi</td><td>Varför lär du dig svenska?</td></tr>
    </tbody>
  </table>
  <p>⚠️ Ne confonds pas <strong>var</strong> (où l’on est) et <strong>vart</strong> (où l’on va). Et « var » est aussi le passé de « vara » (être) !</p>`
    },
    {
      title: 'Ordre des mots : phrase vs question',
      html: `
  <p>En suédois, le verbe se place en <strong>2ᵉ position</strong> dans une phrase affirmative (règle du V2) :</p>
  <ul>
    <li><em>Jag bor i Stockholm.</em> (1ᵉʳ : jag — 2ᵉ : bor)</li>
    <li><em>Idag bor jag i Stockholm.</em> (même règle : le verbe reste 2ᵉ !)</li>
  </ul>
  <p>Deux types de questions :</p>
  <ul>
    <li><b>Mot interrogatif en tête</b> : <em>Vad heter du? Var kommer du från? Hur mår du?</em></li>
    <li><b>Oui/non : verbe en 1ʳᵉ position</b> : <em>Är du svensk? Bor du i Paris? Talar du franska?</em></li>
  </ul>
  <p>Négation : <strong>inte</strong> après le verbe : <em>Jag bor <strong>inte</strong> i Paris.</em></p>`
    },
    {
      title: 'Nationalités et langues',
      html: `
  <p>Deux mots à ne pas confondre :</p>
  <ul>
    <li>La <strong>nationalité</strong> = adjectif : <em>Jag är <strong>fransk</strong>.</em> (je suis français)</li>
    <li>La <strong>langue</strong> = nom en -a : <em>Jag talar <strong>franska</strong>.</em> (je parle français)</li>
  </ul>
  <table class="vocab-table">
    <thead><tr><th>Pays</th><th>Nationalité</th><th>Langue</th></tr></thead>
    <tbody>
      <tr><td>Sverige</td><td>svensk</td><td>svenska</td></tr>
      <tr><td>Frankrike</td><td>fransk</td><td>franska</td></tr>
      <tr><td>Tyskland</td><td>tysk</td><td>tyska</td></tr>
      <tr><td>Spanien</td><td>spansk</td><td>spanska</td></tr>
    </tbody>
  </table>
  <p>⚠️ Contrairement au français, <strong>pas de majuscule</strong> en suédois pour les langues et nationalités : <em>svenska, fransk</em>. Les pays, eux, prennent une majuscule : <em>Sverige, Frankrike</em>.</p>`
    },
    {
      title: 'Les métiers sans article',
      html: `
  <p>Pour dire son métier, on n’emploie PAS d’article — comme en français :</p>
  <ul>
    <li><em>Jag är <strong>lärare</strong>.</em> (Je suis enseignant.) — PAS « en lärare »</li>
    <li><em>Hon är <strong>läkare</strong>.</em> (Elle est médecin.)</li>
    <li><em>Vi är <strong>studenter</strong>.</em> (Nous sommes étudiants.)</li>
  </ul>
  <p>Pour demander : <em>Vad jobbar du med?</em> (Qu’est-ce que tu fais dans la vie ?) — ou <em>Vad är du?</em></p>
  <p>Quelques métiers : <em>kock</em> (cuisinier), <em>polis</em> (policier), <em>sjuksköterska</em> (infirmier/ère), <em>ingenjör</em> (ingénieur), <em>servitör</em> (serveur).</p>`
    },
  ],

  exercises: [
    {
      id: 'm1-1', type: 'qcm',
      prompt: 'Comment dit-on « bonjour » le matin ?',
      options: ['God natt', 'God kväll', 'God morgon', 'Hej då'],
      answer: 2,
      speakText: 'God morgon',
      explain: '« God morgon » = bonjour le matin. « God kväll » = bonsoir, « god natt » = bonne nuit.',
    },
    {
      id: 'm1-2', type: 'qcm',
      prompt: '« Var kommer du från ? » veut dire…',
      options: ['Où habites-tu ?', 'D’où viens-tu ?', 'Comment vas-tu ?', 'Que fais-tu ?'],
      answer: 1,
      speakText: 'Var kommer du från ?',
      explain: 'komma från = venir de ; var = où. « Var kommer du från ? » = d’où viens-tu ?',
    },
    {
      id: 'm1-3', type: 'qcm',
      prompt: 'Choisissez la phrase correcte : « Je suis français. »',
      options: ['Jag är Frankrike.', 'Jag är en fransk.', 'Jag är fransk.', 'Jag är franska.'],
      answer: 2,
      explain: 'La nationalité = adjectif sans article : Jag är fransk. (franska = la langue ; Frankrike = le pays)',
    },
    {
      id: 'm1-4', type: 'qcm',
      prompt: 'Comment demander le nom de quelqu’un ?',
      options: ['Vad heter du ?', 'Hur heter du ?', 'Vad är du ?', 'Vem heter du ?'],
      answer: 0,
      speakText: 'Vad heter du ?',
      explain: 'Vad heter du ? — heter ne se conjugue pas et reste entre « vad » et « du ».',
    },
    {
      id: 'm1-5', type: 'qcm',
      prompt: 'Complétez : « Jag ___ från Japan. » (venir)',
      options: ['bor', 'kommer', 'heter', 'talar'],
      answer: 1,
      explain: 'komma från = venir de : Jag kommer från Japan.',
    },
    {
      id: 'm1-6', type: 'qcm',
      prompt: 'Choisissez la phrase correcte : « Je parle suédois et français. »',
      options: ['Jag talar svenska och franska.', 'Jag talar svensk och fransk.', 'Jag är svenska och franska.', 'Jag talar Sverige och Frankrike.'],
      answer: 0,
      speakText: 'Jag talar svenska och franska.',
      explain: 'Les langues = des noms : svenska, franska. talar = parle.',
    },
    {
      id: 'm1-7', type: 'qcm',
      prompt: 'En Suède, pour dire « vous » (politesse), on utilise…',
      options: ['ni', 'de', 'du', 'hon'],
      answer: 2,
      explain: 'On tutoie tout le monde : « du ». « ni » ne sert que pour le pluriel.',
    },
    {
      id: 'm1-8', type: 'qcm',
      prompt: 'Que répond-on quand quelqu’un dit « varsågod » ?',
      options: ['Ursäkta', 'Förlåt', 'Hej då', 'Tack'],
      answer: 3,
      explain: 'varsågod = de rien → on répond « tack » (merci).',
    },
    {
      id: 'm1-9', type: 'match',
      prompt: 'Associez les salutations.',
      pairs: [
        ['hej', 'salut'],
        ['god morgon', 'bonjour (le matin)'],
        ['god kväll', 'bonsoir'],
        ['god natt', 'bonne nuit'],
        ['hej då', 'au revoir'],
      ],
    },
    {
      id: 'm1-10', type: 'match',
      prompt: 'Associez les pays.',
      pairs: [
        ['Sverige', 'la Suède'],
        ['Frankrike', 'la France'],
        ['Turkiet', 'la Turquie'],
        ['Brasilien', 'le Brésil'],
        ['Japan', 'le Japon'],
      ],
    },
    {
      id: 'm1-11', type: 'match',
      prompt: 'Associez les langues.',
      pairs: [
        ['svenska', 'le suédois'],
        ['franska', 'le français'],
        ['engelska', 'l’anglais'],
        ['tyska', 'l’allemand'],
        ['spanska', 'l’espagnol'],
      ],
    },
    {
      id: 'm1-12', type: 'match',
      prompt: 'Associez les métiers.',
      pairs: [
        ['lärare', 'enseignant(e)'],
        ['läkare', 'médecin'],
        ['kock', 'cuisinier'],
        ['polis', 'policier'],
        ['student', 'étudiant(e)'],
      ],
    },
    {
      id: 'm1-13', type: 'fill',
      prompt: 'Complétez : Jag ___ i Stockholm. (habiter)',
      word: 'bor',
      bank: ['bor', 'kommer', 'heter', 'talar'],
      explain: 'bo i + lieu = habiter à : Jag bor i Stockholm.',
    },
    {
      id: 'm1-14', type: 'fill',
      prompt: 'Complétez : Vad heter ___ ? (tu)',
      word: 'du',
      bank: ['du', 'jag', 'ni', 'de'],
      explain: 'Vad heter du ? = comment t’appelles-tu ?',
    },
    {
      id: 'm1-15', type: 'fill',
      prompt: 'Complétez : Jag talar svenska och ___. (anglais)',
      word: 'engelska',
      bank: ['engelska', 'Sverige', 'fransk', 'namn'],
      explain: 'engelska = l’anglais (la langue). Les langues se disent sans article.',
    },
    {
      id: 'm1-16', type: 'fill',
      prompt: 'Complétez : Hon ___ från Turkiet. (venir)',
      word: 'kommer',
      bank: ['kommer', 'bor', 'heter', 'är'],
      explain: 'komma från = venir de : Hon kommer från Turkiet.',
    },
    {
      id: 'm1-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Hej! Jag heter Anna. Vad heter du?',
      options: [
        'Elle se présente et demande le nom de l’autre.',
        'Elle demande l’heure.',
        'Elle dit au revoir.',
        'Elle parle de sa famille.',
      ],
      answer: 0,
      explain: 'heter = s’appeler : « Jag heter Anna » = je m’appelle Anna.',
    },
    {
      id: 'm1-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag kommer från Brasilien men jag bor i Sverige.',
      options: [
        'J’habite au Brésil et je viens de Suède.',
        'Je suis brésilien et suédois.',
        'Je viens du Brésil mais j’habite en Suède.',
        'Je vais au Brésil demain.',
      ],
      answer: 2,
      explain: 'kommer från = venir de ; bor i = habiter à.',
    },
    {
      id: 'm1-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Hon talar franska, engelska och lite spanska.',
      options: [
        'Elle est française et anglaise.',
        'Elle parle français, anglais et un peu espagnol.',
        'Elle enseigne le suédois.',
        'Elle vient d’Espagne.',
      ],
      answer: 1,
      explain: 'talar = parle ; lite spanska = un peu espagnol.',
    },
    {
      id: 'm1-20', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Han är kock. Han jobbar på en restaurang.',
      options: [
        'Il est médecin. Il travaille à l’hôpital.',
        'Il est enseignant. Il travaille à l’école.',
        'Il est policier. Il travaille dans un commissariat.',
        'Il est cuisinier. Il travaille dans un restaurant.',
      ],
      answer: 3,
      explain: 'kock = cuisinier ; restaurang = restaurant.',
    },
    {
      id: 'm1-21', type: 'dictee',
      prompt: 'Dictée — écrivez la salutation du matin (2 mots).',
      text: 'God morgon',
      explain: 'G-O-D M-O-R-G-O-N : « god morgon » = bonjour le matin.',
    },
    {
      id: 'm1-22', type: 'dictee',
      prompt: 'Dictée — écrivez la question (3 mots).',
      text: 'Vad heter du?',
      explain: 'V-A-D H-E-T-E-R D-U : « comment t’appelles-tu ? »',
    },
    {
      id: 'm1-23', type: 'dictee',
      prompt: 'Dictée — écrivez la phrase (4 mots).',
      text: 'Jag kommer från Frankrike.',
      explain: 'komma från = venir de ; Frankrike = la France.',
    },
    {
      id: 'm1-24', type: 'translate',
      fr: 'Je m’appelle Marie.',
      answer: 'Jag heter Marie.',
      accept: ['Jag heter Marie.'],
      speakText: 'Jag heter Marie.',
      explain: 'heter ne se conjugue pas : jag heter, du heter, han heter…',
    },
    {
      id: 'm1-25', type: 'translate',
      fr: 'D’où viens-tu ?',
      answer: 'Var kommer du från ?',
      accept: ['Var kommer du från?', 'Var kommer du ifrån?'],
      explain: 'Var kommer du från ? = d’où viens-tu ?',
    },
    {
      id: 'm1-26', type: 'translate',
      fr: 'Je parle suédois et anglais.',
      answer: 'Jag talar svenska och engelska.',
      accept: ['Jag talar svenska och engelska.'],
      explain: 'Les langues = noms sans article : svenska, engelska.',
    },
    {
      id: 'm1-27', type: 'translate',
      fr: 'Elle est étudiante. Elle habite à Paris.',
      answer: 'Hon är student. Hon bor i Paris.',
      accept: ['Hon är student. Hon bor i Paris.'],
      explain: 'Pas d’article devant student ; bo i = habiter à.',
    },
  ]
};
