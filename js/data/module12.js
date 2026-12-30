/* ============================================================
   Module 12 — Vad gillar du ? (Kapitel 12)
   ============================================================ */
window.Module12 = {
  id: '12',
  title: 'Vad gillar du ?',
  intro: 'Goûts alimentaires, fréquence (alltid…aldrig) et subordonnées (att, när, eftersom, om). L’équivalent du Kapitel 12 de Rivstart A1+A2.',

  vocab: [
    { sv: 'gillar', fr: 'aime (verbe gilla)' },
    { sv: 'tycker om', fr: 'aimer, apprécier' },
    { sv: 'glass', fr: 'glace (glacé)' },
    { sv: 'jordgubbar', fr: 'fraises (pluriel)' },
    { sv: 'pannkakor', fr: 'pannes (pluriel)' },
    { sv: 'köttbullar', fr: 'boulettes de viande (pluriel)' },
    { sv: 'köttfärssås', fr: 'sauce bolognaise' },
    { sv: 'spagetti', fr: 'spaghetti' },
    { sv: 'sushi', fr: 'sushi' },
    { sv: 'lax', fr: 'saumon' },
    { sv: 'sill', fr: 'hareng (mariné)' },
    { sv: 'korv', fr: 'saucisse' },
    { sv: 'grönsaker', fr: 'légumes (pluriel)' },
    { sv: 'potatis', fr: 'pomme de terre' },
    { sv: 'fisk', fr: 'poisson' },
    { sv: 'älg', fr: 'élan (d’Europe)' },
    { sv: 'lingonsylt', fr: 'confiture d’airelles' },
    { sv: 'råg', fr: 'seigle (pain de seigle)' },
    { sv: 'godis', fr: 'bonbons, confiseries' },
    { sv: 'ost', fr: 'fromage' },
    { sv: 'alltid', fr: 'toujours' },
    { sv: 'ofta', fr: 'souvent' },
    { sv: 'ibland', fr: 'parfois' },
    { sv: 'sällan', fr: 'rarement' },
    { sv: 'aldrig', fr: 'jamais (ne…jamais)' },
  ],

  grammar: [
    {
      title: 'Exprimer ses goûts : gillar / tycker om',
      html: `
  <p>Deux verbes très courants pour parler de ses goûts :</p>
  <ul>
    <li><strong>gilla</strong> : <em>Jag gillar glass.</em> (J’aime la glace.) — <em>Jag gillar <strong>inte</strong> fisk.</em></li>
    <li><strong>tycker om</strong> : <em>Jag tycker om lax.</em> (J’aime le saumon.) — <em>Jag tycker <strong>inte</strong> om sushi.</em></li>
  </ul>
  <p>Au interrogatif, le verbe passe en premier : <em><strong>Gillar</strong> du glass?</em> / <em><strong>Tycker</strong> du om fisk?</em></p>
  <p>Avec un autre verbe, on emploie <strong>att + infinitif</strong> : <em>Jag gillar <strong>att äta</strong> pannkakor.</em> (J’aime manger des crêpes.)</p>`
    },
    {
      title: 'La fréquence : alltid, ofta, ibland, sällan, aldrig',
      html: `
  <p>Les mots de fréquence se placent <strong>après le verbe</strong> :</p>
  <ul>
    <li><em>Jag äter <strong>alltid</strong> frukost.</em> (Je mange toujours le petit-déjeuner.)</li>
    <li><em>Vi gillar <strong>ofta</strong> sushi.</em></li>
    <li><em>Hon dricker kaffe <strong>ibland</strong>.</em></li>
    <li><em>Jag äter <strong>sällan</strong> kött.</em></li>
    <li><em>Jag äter <strong>aldrig</strong> godis.</em> (Je ne mange jamais de bonbons.)</li>
  </ul>
  <p>⚠️ <strong>aldrig</strong> contient déjà la négation : jamais de « inte » avec ! On dit <em>Jag äter aldrig fisk.</em> — et NON « Jag äter inte aldrig fisk ».</p>`
    },    {
      title: 'La subordonnée avec « att »',
      html: `
  <p>Après <strong>att</strong> (que), le verbe se place <strong>à la fin</strong> de sa proposition :</p>
  <ul>
    <li><em>Jag tror <strong>att</strong> han <strong>kommer</strong>.</em> (Je pense qu’il vient.)</li>
    <li><em>Jag vet <strong>att</strong> hon <strong>gillar</strong> inte fisk.</em></li>
    <li><em>Jag tycker <strong>att</strong> maten <strong>är</strong> god.</em> (Je trouve que la nourriture est bonne.)</li>
  </ul>
  <p>⚠️ Ne pas confondre : <strong>tycker om</strong> = aimer qqch, mais <strong>tycker att</strong> = trouver que / être d’avis que.</p>`
    },
    {
      title: 'Les subordonnées : när, eftersom, om',
      html: `
  <p>Trois conjonctions très utiles, avec le verbe en fin de proposition :</p>
  <ul>
    <li><strong>när</strong> (quand) : <em>Jag äter frukost <strong>när</strong> jag kommer hem.</em></li>
    <li><strong>eftersom</strong> (parce que) : <em>Jag äter inte kött <strong>eftersom</strong> jag är vegetarian.</em></li>
    <li><strong>om</strong> (si) : <em><strong>Om</strong> det regnar, stannar vi hemma.</em> (S’il pleut, nous restons à la maison.)</li>
  </ul>
  <p>💡 <strong>eftersom</strong> introduit la CAUSE : <em>Jag stannar hemma eftersom det regnar.</em> (Je reste à la maison parce qu’il pleut.)</p>`
    },
    {
      title: 'Proposition subordonnée en premier : le verbe d’abord',
      html: `
  <p>Quand la phrase commence par la subordonnée, la principale commence par le <strong>verbe</strong> (règle du V2) :</p>
  <ul>
    <li><em><strong>När</strong> Lena kommer hem, <strong>dricker</strong> hon kaffe.</em></li>
    <li><em><strong>Om</strong> du är hungrig, <strong>ta</strong> en pannkaka!</em></li>
  </ul>
  <p>Comparez : <em>Jag dricker kaffe när Lena kommer hem.</em> (subordonnée après → ordre normal).</p>
  <p>⚠️ « När Lena kommer hem, hon dricker kaffe » est FAUX : le verbe doit précéder le sujet.</p>`
    },
    {
      title: 'Préférer : hellre / föredrar',
      html: `
  <ul>
    <li><strong>föredrar … framför …</strong> : <em>Jag föredrar te framför kaffe.</em> (Je préfère le thé au café.)</li>
    <li><strong>hellre</strong> (plutôt) : <em>Jag vill hellre stanna hemma.</em> (Je préfère rester à la maison.)</li>
    <li><em>Vad vill du hellre äta — fisk eller kött?</em></li>
  </ul>
  <p>💡 <strong>hellre</strong> se place après le verbe : <em>jag vill hellre</em>, <em>jag dricker hellre te</em>.</p>`
    },
  ],

  exercises: [
    {
      id: 'm12-1', type: 'qcm',
      prompt: 'Choisissez la phrase correcte : « J’aime le saumon. »',
      options: ['Jag gillar lax.', 'Jag gillar till lax.', 'Jag tycker lax.', 'Jag gillar att lax.'],
      answer: 0,
      explain: 'gillar + nom : Jag gillar lax. (att ne s’emploie qu’avec un infinitif : gillar att äta…)',
    },
    {
      id: 'm12-2', type: 'qcm',
      prompt: 'Où place-t-on « ofta » (souvent) ?',
      options: [
        'Après le verbe : Jag äter ofta fisk.',
        'Avant le verbe : Jag ofta äter fisk.',
        'En première position : Ofta jag äter fisk.',
        'À la fin : Jag äter fisk ofta.',
      ],
      answer: 0,
      explain: 'Le mot de fréquence se place après le verbe : Jag äter ofta fisk.',
    },
    {
      id: 'm12-3', type: 'qcm',
      prompt: 'Choisissez la phrase correcte : « Je ne mange jamais de viande. »',
      options: ['Jag äter inte aldrig kött.', 'Jag äter aldrig kött.', 'Jag aldrig äter kött.', 'Jag inte äter aldrig kött.'],
      answer: 1,
      explain: 'aldrig contient déjà la négation : jamais de « inte » avec !',
      hint: 'aldrig = ne…jamais (toute seule).',
    },
    {
      id: 'm12-4', type: 'qcm',
      prompt: 'Choisissez la phrase correcte : « Je pense qu’il vient. »',
      options: ['Jag tror att han kommer.', 'Jag tror att kommer han.', 'Jag tror han att kommer.', 'Jag tror kommer han.'],
      answer: 0,
      explain: 'Après « att », le verbe va à la fin : …att han kommer.',
    },
    {
      id: 'm12-5', type: 'qcm',
      prompt: 'Complétez : « När bussen kommer, ___ vi. »',
      options: ['går', 'vi går', 'att går', 'kommer'],
      answer: 0,
      explain: 'Subordonnée en premier → la principale commence par le verbe : går vi (pas « vi går »).',
      hint: 'Règle du V2 : le verbe en 2ᵉ position.',
    },
    {
      id: 'm12-6', type: 'qcm',
      prompt: 'Complétez : « Nisse äter inte kött ___ han är vegetarian. »',
      options: ['eftersom', 'när', 'om', 'att'],
      answer: 0,
      explain: 'eftersom = parce que : on donne la cause (il est végétarien).',
    },
    {
      id: 'm12-7', type: 'qcm',
      prompt: 'Complétez : « Jag ___ om lax. » (j’aime le saumon)',
      options: ['tycker', 'tror', 'gillar', 'vet'],
      answer: 0,
      explain: 'tycker om = aimer. Avec « om », on ne peut pas employer gillar (gillar se construit sans préposition).',
    },
    {
      id: 'm12-8', type: 'qcm',
      prompt: 'Choisissez la phrase correcte : « Je préfère le thé au café. »',
      options: ['Jag föredrar te framför kaffe.', 'Jag hellre te än kaffe.', 'Jag föredrar te till kaffe.', 'Jag preferring te framför kaffe.'],
      answer: 0,
      explain: 'föredrar X framför Y = préférer X à Y.',
    },
    {
      id: 'm12-9', type: 'match',
      prompt: 'Associez la cuisine suédoise.',
      pairs: [
        ['glass', 'glacé'],
        ['köttbullar', 'boulettes de viande'],
        ['lax', 'saumon'],
        ['sill', 'hareng mariné'],
        ['korv', 'saucisse'],
        ['godis', 'bonbons'],
      ],
    },
    {
      id: 'm12-10', type: 'match',
      prompt: 'Associez encore de la nourriture.',
      pairs: [
        ['pannkakor', 'crêpes'],
        ['lingonsylt', 'confiture d’airelles'],
        ['jordgubbar', 'fraises'],
        ['älg', 'élan'],
        ['potatis', 'pomme de terre'],
        ['ost', 'fromage'],
      ],
    },
    {
      id: 'm12-11', type: 'match',
      prompt: 'Associez les mots de fréquence.',
      pairs: [
        ['alltid', 'toujours'],
        ['ofta', 'souvent'],
        ['ibland', 'parfois'],
        ['sällan', 'rarement'],
        ['aldrig', 'jamais'],
      ],
    },
    {
      id: 'm12-12', type: 'match',
      prompt: 'Associez les mots de liaison et d’opinion.',
      pairs: [
        ['att', 'que'],
        ['eftersom', 'parce que'],
        ['när', 'quand'],
        ['om', 'si'],
        ['tycker om', 'aimer qqch'],
      ],
    },
    {
      id: 'm12-13', type: 'fill',
      prompt: 'Complétez : Jag gillar ___ och jordgubbar. (glace)',
      word: 'glass',
      bank: ['glass', 'fisk', 'ost', 'sill'],
      explain: 'glass = glace ; « Jag gillar glass. » — attention, gillar s’écrit avec deux l.',
      hint: 'Ce mot commence par g et se prononce « gille ».',
    },
    {
      id: 'm12-14', type: 'fill',
      prompt: 'Complétez : Jag äter ___ frukost. (toujours)',
      word: 'alltid',
      bank: ['alltid', 'aldrig', 'sällan', 'när'],
      explain: 'alltid = toujours, après le verbe : Jag äter alltid frukost.',
    },
    {
      id: 'm12-15', type: 'fill',
      prompt: 'Complétez : Jag äter inte fisk ___ jag inte gillar den.',
      word: 'eftersom',
      bank: ['eftersom', 'att', 'och', 'men'],
      explain: 'eftersom = parce que ; le verbe de la subordonnée va à la fin.',
      hint: 'Cette conjonction introduit la cause.',
    },
    {
      id: 'm12-16', type: 'fill',
      prompt: 'Complétez : ___ du gillar sushi ?',
      word: 'Gillar',
      bank: ['Gillar', 'Tycker', 'Tror', 'Gör'],
      explain: 'Question avec gillar → verbe en premier : Gillar du…? (Tycker demanderait « om ».)',
    },
    {
      id: 'm12-17', type: 'listen',
      prompt: 'Écoutez la phrase, puis choisissez sa traduction.',
      sentence: 'Jag tycker om lax men jag gillar inte sill.',
      options: [
        'J’aime le saumon mais je n’aime pas le hareng.',
        'Je n’aime pas le saumon mais j’aime le hareng.',
        'J’aime le saumon et le hareng.',
        'Je préfère le hareng au saumon.',
      ],
      answer: 0,
      explain: 'tycker om = aimer ; gillar inte = ne pas aimer ; men = mais.',
    },
    {
      id: 'm12-18', type: 'listen',
      prompt: 'Écoutez la phrase, puis choisissez sa traduction.',
      sentence: 'När det regnar, stannar vi hemma.',
      options: [
        'Quand il pleut, nous restons à la maison.',
        'Quand il pleut, nous sortons.',
        'S’il pleut, nous jouons au football.',
        'Parce qu’il pleut, nous partons.',
      ],
      answer: 0,
      explain: 'Subordonnée en premier → la principale commence par le verbe : stannar vi.',
    },
    {
      id: 'm12-19', type: 'listen',
      prompt: 'Écoutez la phrase, puis choisissez sa traduction.',
      sentence: 'Jag tror att hon gillar sushi.',
      options: [
        'Je pense qu’elle aime les sushis.',
        'Je sais qu’elle aime le poisson.',
        'Elle pense que j’aime les sushis.',
        'Je pense qu’elle aime le hareng.',
      ],
      answer: 0,
      explain: 'tror att = penser que ; après « att », le verbe va à la fin.',
    },
    {
      id: 'm12-20', type: 'listen',
      prompt: 'Écoutez la phrase, puis choisissez sa traduction.',
      sentence: 'Jag äter aldrig godis på morgonen.',
      options: [
        'Je ne mange jamais de bonbons le matin.',
        'Je mange toujours des bonbons le matin.',
        'Je mange parfois des bonbons le soir.',
        'Je mange des bonbons parce que j’ai faim.',
      ],
      answer: 0,
      explain: 'aldrig = ne…jamais (sans « inte ») ; på morgonen = le matin.',
    },
    {
      id: 'm12-21', type: 'dictee',
      prompt: 'Dictée — écrivez la phrase en suédois.',
      text: 'Jag gillar inte fisk.',
      explain: 'inte se place après le verbe : gillar inte. « fisk » = poisson.',
    },
    {
      id: 'm12-22', type: 'dictee',
      prompt: 'Dictée — écrivez la phrase en suédois.',
      text: 'Jag tror att hon gillar sushi.',
      explain: 'Après « att », le verbe va à la fin de sa proposition : …att hon gillar sushi.',
    },
    {
      id: 'm12-23', type: 'dictee',
      prompt: 'Dictée — écrivez la phrase en suédois.',
      text: 'Vi äter alltid frukost hemma.',
      explain: 'alltid (toujours) se place après le verbe : äter alltid.',
    },
    {
      id: 'm12-24', type: 'translate',
      fr: 'J’aime la glace.',
      answer: 'Jag gillar glass.',
      accept: ['Jag gillar glass.'],
      explain: 'gillar + nom (sans préposition ni att).',
    },
    {
      id: 'm12-25', type: 'translate',
      fr: 'Je n’aime pas le poisson.',
      answer: 'Jag gillar inte fisk.',
      accept: ['Jag gillar inte fisk.', 'Jag tycker inte om fisk.'],
      explain: 'Négation avec inte après le verbe — ou avec tycker om : tycker inte om.',
    },
    {
      id: 'm12-26', type: 'translate',
      fr: 'Je pense qu’elle aime les boulettes de viande.',
      answer: 'Jag tror att hon gillar köttbullar.',
      accept: ['Jag tror att hon gillar köttbullar.'],
      explain: 'tror att + subordonnée : le verbe va à la fin.',
    },
    {
      id: 'm12-27', type: 'translate',
      fr: 'Je ne mange jamais de bonbons.',
      answer: 'Jag äter aldrig godis.',
      accept: ['Jag äter aldrig godis.'],
      explain: 'aldrig = ne…jamais, sans « inte » avec.',
    },
    {
      id: 'm12-28', type: 'translate',
      fr: 'Quand je suis affamé, je mange.',
      answer: 'När jag är hungrig, äter jag.',
      accept: ['När jag är hungrig äter jag.', 'När jag är hungrig så äter jag.'],
      explain: 'Subordonnée en premier → la principale commence par le verbe : äter jag.',
    },
  ]
};
