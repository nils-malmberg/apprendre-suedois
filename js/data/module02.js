/* ============================================================
   Module 02 — Hur mår du ? (Kapitel 2)
   ============================================================ */
window.Module02 = {
  id: '2',
  title: 'Hur mår du ?',
  intro: 'Demander et décrire son état, parler de sa famille et de sa situation sentimentale — et découvrir le système défini/indéfini (le « le/la » collé au mot). L’équivalent du Kapitel 2 de Rivstart A1+A2.',

  vocab: [
    { sv: 'hur mår du ?', fr: 'comment vas-tu ?' },
    { sv: 'jag mår bra', fr: 'je vais bien' },
    { sv: 'jag mår dåligt', fr: 'je ne vais pas bien' },
    { sv: 'jag mår ganska bra', fr: 'je vais assez bien' },
    { sv: 'far', fr: 'papa' },
    { sv: 'mor', fr: 'maman' },
    { sv: 'föräldrar', fr: 'les parents (pluriel)' },
    { sv: 'bror', fr: 'frère' },
    { sv: 'syster', fr: 'sœur' },
    { sv: 'ett barn', fr: 'un enfant (pluriel : barn)' },
    { sv: 'en son', fr: 'un fils' },
    { sv: 'en dotter', fr: 'une fille' },
    { sv: 'en make', fr: 'un mari' },
    { sv: 'en maka', fr: 'une épouse' },
    { sv: 'gift', fr: 'marié(e)' },
    { sv: 'ogift', fr: 'célibataire (non marié(e))' },
    { sv: 'sambo', fr: 'concubin(e), en couple qui vit ensemble' },
    { sv: 'särbo', fr: 'en couple mais vivant séparément' },
    { sv: 'en bok', fr: 'un livre' },
    { sv: 'ett hus', fr: 'une maison' },
    { sv: 'en stol', fr: 'une chaise' },
    { sv: 'en flicka', fr: 'une fille' },
    { sv: 'en katt', fr: 'un chat' },
    { sv: 'en dörr', fr: 'une porte' },
  ],

  grammar: [
    {
      title: '« Hur mår du ? » : parler de son état',
      html: `
  <p>Pour demander comment va quelqu’un : <em><strong>Hur mår du?</strong></em> — ou, familièrement : <em>Hur är läget?</em> (comment ça va ?)</p>
  <p>Le verbe <strong>må</strong> (aller, se porter) est invariable au présent, comme tous les verbes suédois : <em>jag mår, du mår, han mår…</em> (pas de terminaison !)</p>
  <p>Réponses possibles :</p>
  <ul>
    <li><em>Jag mår <strong>bra</strong>, tack!</em> (je vais bien, merci !)</li>
    <li><em>Jag mår <strong>ganska bra</strong>.</em> (je vais assez bien.)</li>
    <li><em>Jag mår <strong>dåligt</strong>.</em> (je ne vais pas bien.)</li>
    <li><em>Jag mår <strong>inte så bra</strong>.</em> (je ne vais pas très bien.)</li>
  </ul>
  <p>💡 On répond souvent par une question : <em>« Jag mår bra, tack. <strong>Du då?</strong> »</em> (Et toi ?)</p>`
    },
    {
      title: 'La famille de base',
      html: `
  <table class="vocab-table">
    <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
    <tbody>
      <tr><td><b>far</b> / <b>mor</b></td><td>papa / maman</td></tr>
      <tr><td><b>föräldrar</b></td><td>les parents (pluriel)</td></tr>
      <tr><td><b>bror</b> / <b>syster</b></td><td>frère / sœur</td></tr>
      <tr><td><b>ett barn</b> (pluriel : <b>barn</b>)</td><td>un enfant (des enfants)</td></tr>
      <tr><td><b>en son</b> / <b>en dotter</b></td><td>un fils / une fille</td></tr>
      <tr><td><b>en make</b> / <b>en maka</b></td><td>un mari / une épouse</td></tr>
    </tbody>
  </table>
  <p>Exemples : <em>Vi har ett barn.</em> (Nous avons un enfant.) · <em>Hon har en bror.</em> (Elle a un frère.) · <em>Föräldrarna bor i Norge.</em> (Les parents habitent en Norvège.)</p>`
    },
    {
      title: 'Situation sentimentale : gift, ogift, sambo, särbo',
      html: `
  <p>Comme pour les métiers, <strong>pas d’article</strong> devant gift/ogift :</p>
  <ul>
    <li><strong>gift</strong> (marié(e)) : <em>Jag är gift.</em> — <em>Han är gift med en svensk.</em></li>
    <li><strong>ogift</strong> (célibataire) : <em>Jag är ogift.</em> (Je ne suis pas marié(e).)</li>
    <li><strong>sambo</strong> (concubin(e), on vit ensemble) : <em>Vi är sambo.</em> (Nous vivons ensemble.)</li>
    <li><strong>särbo</strong> (en couple mais chacun chez soi) : <em>Hon är särbo.</em></li>
  </ul>
  <p>💡 « Sambo » s’emploie aussi comme nom : <em>Han är min sambo</em> (il est mon concubin). Attention : « min » (mon/ma) arrive au module 6 !</p>`
    },
    {
      title: 'Les deux genres : en et ett',
      html: `
  <p>En suédois, il n’y a pas de masculin/féminin comme en français, mais deux genres grammaticaux :</p>
  <ul>
    <li><b>en</b> (commun) : <i>en bok</i> (un livre), <i>en katt</i> (un chat), <i>en flicka</i> (une fille)</li>
    <li><b>ett</b> (neutre) : <i>ett hus</i> (une maison), <i>ett barn</i> (un enfant)</li>
  </ul>
  <p><b>Le genre se retient mot par mot</b> (il n’existe pas de règle 100 % fiable). Indice utile : beaucoup de mots en <b>-e</b>, <b>-er</b> ou <b>-um</b> sont <i>ett</i> (<i>ett fönster</i>, <i>ett rum</i>) — mais il y a des exceptions partout. Apprends toujours le nom <b>avec son article</b> : « en katt », jamais juste « katt ».</p>`
    },
    {
      title: 'Le défini : le suffixe -en / -et',
      html: `
  <p>Grande surprise pour un francophone : le suédois ne met presque jamais de mot « le/la » devant le nom. <b>Le défini est un suffixe</b> collé au nom :</p>
  <table class="vocab-table">
    <thead><tr><th>Indéfini</th><th>Défini</th><th>Forme</th></tr></thead>
    <tbody>
      <tr><td>en bok (un livre)</td><td><b>boken</b> (le livre)</td><td>+ <b>-en</b></td></tr>
      <tr><td>en flicka (une fille)</td><td><b>flickan</b> (la fille)</td><td>+ <b>-n</b> (mots en -e)</td></tr>
      <tr><td>ett hus (une maison)</td><td><b>huset</b> (la maison)</td><td>+ <b>-et</b></td></tr>
      <tr><td>ett barn (un enfant)</td><td><b>barnet</b> (l’enfant)</td><td>+ <b>-et</b></td></tr>
    </tbody>
  </table>
  <p>Exemples : <i><b>Katten</b> sover på stolen.</i> (Le chat dort sur la chaise.) · <i><b>Huset</b> är stort.</i> (La maison est grande.)</p>`
    },
    {
      title: 'Les pluriels',
      html: `
  <p>Deux grandes familles de pluriel :</p>
  <ul>
    <li><b>Mots en-</b> : <b>-ar</b> (<i>en bil → bilar</i>, <i>en stol → stolar</i>, <i>en dörr → dörrar</i>), <b>-er</b> avec changement de voyelle (<i>en bok → böcker</i>), ou <b>-or</b> (<i>en flicka → flickor</i>).</li>
    <li><b>Mots ett-</b> : souvent <b>invariables</b> : <i>ett hus → hus</i>, <i>ett barn → barn</i>.</li>
  </ul>
  <table class="vocab-table">
    <thead><tr><th>Indéfini</th><th>Défini</th><th>Pluriel</th><th>Pluriel défini</th></tr></thead>
    <tbody>
      <tr><td>en bok</td><td>boken</td><td>böcker</td><td>böckerna</td></tr>
      <tr><td>ett hus</td><td>huset</td><td>hus</td><td>husen</td></tr>
      <tr><td>en flicka</td><td>flickan</td><td>flickor</td><td>flickorna</td></tr>
      <tr><td>en katt</td><td>katten</td><td>katter</td><td>katterna</td></tr>
      <tr><td>en stol</td><td>stolen</td><td>stolar</td><td>stolarna</td></tr>
    </tbody>
  </table>
  <p>Ne panique pas : commence par les pluriels des mots du module !</p>`
    },
    {
      title: 'L’adjectif après le défini : -a',
      html: `
  <p>Quand un nom est au <strong>défini</strong>, l’adjectif prend <b>-a</b> :</p>
  <ul>
    <li><em>en <strong>ny</strong> bok</em> (un livre nouveau) → <em>den <strong>nya</strong> boken</em> (le livre nouveau)</li>
    <li><em>ett <strong>stort</strong> hus</em> (une grande maison) → <em>det <strong>stora</strong> huset</em> (la grande maison)</li>
    <li><em>en <strong>ung</strong> flicka</em> → <em>den <strong>unga</strong> flickan</em></li>
  </ul>
  <p>💡 Au définitionnel (en/ett), l’adjectif s’accorde autrement (en → base, ett → +t) : on reverra tout ça au module 5. Pour l’instant, retiens surtout : <strong>défini → adjectif en -a</strong>.</p>`
    },
  ],

  exercises: [
    {
      id: 'm2-1', type: 'qcm',
      prompt: 'Comment demander « comment vas-tu ? » ?',
      options: ['Vad mår du ?', 'Hur mår du ?', 'Hur är du ?', 'Var mår du ?'],
      answer: 1,
      speakText: 'Hur mår du ?',
      explain: 'Hur mår du ? — må = aller/se porter. « Hur är läget ? » est la version familière.',
    },
    {
      id: 'm2-2', type: 'qcm',
      prompt: 'Choisissez la phrase correcte : « Je vais bien, merci ! »',
      options: ['Jag är bra, tack !', 'Jag har bra, tack !', 'Jag mår bra, tack !', 'Jag går bra, tack !'],
      answer: 2,
      speakText: 'Jag mår bra, tack !',
      explain: 'Pour parler de son état, on utilise må : Jag mår bra. (pas « jag är bra »)',
    },
    {
      id: 'm2-3', type: 'qcm',
      prompt: 'Quel est le pluriel de « ett barn » ?',
      options: ['två barnen', 'två barn', 'tvåbarn', 'tvåbarns'],
      answer: 1,
      explain: 'Les mots en ett sont souvent invariables au pluriel : ett barn → två barn.',
    },
    {
      id: 'm2-4', type: 'qcm',
      prompt: 'Forme définie de « en bok » (le livre) :',
      options: ['boken', 'boks', 'böcker', 'boksen'],
      answer: 0,
      explain: 'En bok → boken : les mots en -en du commun ajoutent -n au défini.',
    },
    {
      id: 'm2-5', type: 'qcm',
      prompt: 'Forme définie de « ett hus » (la maison) :',
      options: ['husar', 'huser', 'husen', 'huset'],
      answer: 3,
      explain: 'Ett hus → huset : les mots en ett ajoutent -et au défini. (« husen » = les maisons, pluriel défini !)',
    },
    {
      id: 'm2-6', type: 'qcm',
      prompt: 'Quel est le pluriel de « en flicka » ?',
      options: ['flicker', 'flickors', 'flickor', 'flickorn'],
      answer: 2,
      explain: 'En flicka → flickor : les mots en -a prennent -or au pluriel.',
    },
    {
      id: 'm2-7', type: 'qcm',
      prompt: 'Choisissez : « Elle n’est pas mariée. »',
      options: ['Hon har ogift.', 'Hon bor ogift.', 'Hon är ogift.', 'Hon är gift.'],
      answer: 2,
      explain: 'gift = marié(e), ogift = célibataire (non marié(e)). Avec är : Hon är ogift.',
    },
    {
      id: 'm2-8', type: 'qcm',
      prompt: 'Que signifie « Vi är sambo » ?',
      options: ['Nous sommes mariés.', 'Nous sommes célibataires.', 'Nous vivons ensemble.', 'Nous sommes divorcés.'],
      answer: 2,
      explain: 'Sambo = partenaire avec qui on vit ensemble, sans être marié(e).',
    },
    {
      id: 'm2-9', type: 'match',
      prompt: 'Associez la famille.',
      pairs: [
        ['far', 'papa'],
        ['mor', 'maman'],
        ['bror', 'frère'],
        ['syster', 'sœur'],
        ['ett barn', 'un enfant'],
        ['en son', 'un fils'],
        ['en dotter', 'une fille'],
      ],
    },
    {
      id: 'm2-10', type: 'match',
      prompt: 'Associez les formes définies.',
      pairs: [
        ['boken', 'le livre'],
        ['huset', 'la maison'],
        ['flickan', 'la fille'],
        ['katten', 'le chat'],
        ['stolen', 'la chaise'],
        ['dörren', 'la porte'],
      ],
    },
    {
      id: 'm2-11', type: 'match',
      prompt: 'Associez la situation sentimentale.',
      pairs: [
        ['gift', 'marié(e)'],
        ['ogift', 'célibataire (non marié(e))'],
        ['sambo', 'en couple qui vit ensemble'],
        ['särbo', 'en couple mais séparé'],
      ],
    },
    {
      id: 'm2-12', type: 'match',
      prompt: 'Associez les façons de répondre à « Hur mår du ? ».',
      pairs: [
        ['Jag mår bra', 'je vais bien'],
        ['Jag mår dåligt', 'je ne vais pas bien'],
        ['Jag mår ganska bra', 'je vais assez bien'],
        ['Inte så bra', 'pas très bien'],
      ],
    },
    {
      id: 'm2-13', type: 'fill',
      prompt: 'Complétez : Jag ___ bra, tack ! (aller, se porter)',
      word: 'mår',
      bank: ['mår', 'är', 'har', 'gick'],
      explain: 'Jag mår bra = je vais bien. Le verbe må est invariable : jag mår, du mår…',
    },
    {
      id: 'm2-14', type: 'fill',
      prompt: 'Complétez : Hon har en ___. (sœur)',
      word: 'syster',
      bank: ['syster', 'bror', 'dotter', 'maka'],
      explain: 'syster = sœur (bror = frère, dotter = fille, maka = épouse).',
    },
    {
      id: 'm2-15', type: 'fill',
      prompt: 'Complétez : Katten sover på ___. (la chaise)',
      word: 'stolen',
      bank: ['stolen', 'stol', 'stolar', 'stolars'],
      explain: 'stol → stolen (défini). Après « på », on utilise la forme définie : på stolen.',
    },
    {
      id: 'm2-16', type: 'fill',
      prompt: 'Complétez : ___ hus är stort. (une maison)',
      word: 'Ett',
      bank: ['Ett', 'En', 'Det', 'Den'],
      explain: 'Hus est un mot en ett → ett hus. On apprend toujours le nom avec son article : ett hus, en bok…',
      hint: 'Hus est un mot neutre (ett).',
    },
    {
      id: 'm2-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag mår inte så bra. Jag är förkyld.',
      options: [
        'Je vais très bien.',
        'Je ne vais pas très bien, j’ai un rhume.',
        'Je suis fatigué et j’ai sommeil.',
        'Je suis enrhumé mais je vais bien.',
      ],
      answer: 1,
      explain: 'inte så bra = pas très bien ; förkyld = enrhumé.',
    },
    {
      id: 'm2-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Vi har en son och en dotter. De bor i Malmö.',
      options: [
        'Nous avons deux fils.',
        'Nous avons un fils et une fille qui habitent à Malmö.',
        'Nous avons deux filles qui habitent à Stockholm.',
        'Nous avons un fils et une fille qui habitent à Stockholm.',
      ],
      answer: 1,
      explain: 'en son = un fils, en dotter = une fille ; bor i = habite à.',
    },
    {
      id: 'm2-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Hon är gift och har två döttrar.',
      options: [
        'Elle est célibataire et a deux fils.',
        'Elle est mariée et a deux garçons.',
        'Elle est mariée et a deux filles.',
        'Elle est mariée et a un fils et une fille.',
      ],
      answer: 2,
      explain: 'gift = mariée ; döttrar = pluriel de dotter (filles).',
    },
    {
      id: 'm2-20', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Katten sover på stolen. Huset är inte stort.',
      options: [
        'Le chat dort sur la chaise. La maison n’est pas grande.',
        'Le chat dort dans la maison. La chaise est grande.',
        'Le chien dort sur la chaise. La maison est grande.',
        'Le chat est sur la table. La maison est petite.',
      ],
      answer: 0,
      explain: 'katten = le chat (défini) ; huset = la maison (défini).',
    },
    {
      id: 'm2-21', type: 'dictee',
      prompt: 'Dictée — écrivez la question (3 mots).',
      text: 'Hur mår du?',
      explain: 'H-U-R M-Å-R D-U : « comment vas-tu ? »',
    },
    {
      id: 'm2-22', type: 'dictee',
      prompt: 'Dictée — écrivez la réponse (4 mots).',
      text: 'Jag mår bra, tack.',
      explain: 'J-A-G M-Å-R B-R-A, T-A-C-K : « je vais bien, merci ».',
    },
    {
      id: 'm2-23', type: 'dictee',
      prompt: 'Dictée — écrivez la phrase (4 mots).',
      text: 'Vi har två barn.',
      explain: 'V-I H-A-R T-V-Å B-A-R-N : « nous avons deux enfants » (barn est invariable au pluriel).',
    },
    {
      id: 'm2-24', type: 'translate',
      fr: 'Comment vas-tu ?',
      answer: 'Hur mår du ?',
      accept: ['Hur mår du?'],
      speakText: 'Hur mår du ?',
      explain: 'Hur mår du ? = la question standard pour demander comment va quelqu’un.',
    },
    {
      id: 'm2-25', type: 'translate',
      fr: 'Je ne vais pas très bien.',
      answer: 'Jag mår inte så bra.',
      accept: ['Jag mår inte bra.', 'Jag mår dåligt.'],
      speakText: 'Jag mår inte så bra.',
      explain: 'inte après le verbe : jag mår inte så bra.',
    },
    {
      id: 'm2-26', type: 'translate',
      fr: 'Elle a deux sœurs.',
      answer: 'Hon har två systrar.',
      accept: ['Hon har två systrar.'],
      speakText: 'Hon har två systrar.',
      explain: 'har = a ; systrar = pluriel de sœur (syster → systrar).',
    },
    {
      id: 'm2-27', type: 'translate',
      fr: 'Nous avons un fils et une fille.',
      answer: 'Vi har en son och en dotter.',
      accept: ['Vi har en son och en dotter.'],
      speakText: 'Vi har en son och en dotter.',
      explain: 'en son (un fils), en dotter (une fille) — toujours avec l’article en.',
    },
  ]
};
