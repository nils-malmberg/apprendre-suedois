/* ============================================================
   Module 7 — À table !
   ============================================================ */
window.Module07 = {
  id: '7',
  title: 'À table !',
  intro: 'La nourriture, les repas, faire les courses et commander au restaurant : tout le vocabulaire pour parler de ce qu’on mange et de ce qu’on boit, du marché à la table du dîner.',

  vocab: [
    { sv: 'frukost', fr: 'petit-déjeuner' },
    { sv: 'lunch', fr: 'déjeuner (le midi)' },
    { sv: 'middag', fr: 'dîner (le soir)' },
    { sv: 'kvällsmat', fr: 'repas du soir' },
    { sv: 'fika', fr: 'pause café (tradition suédoise !)' },
    { sv: 'frukt', fr: 'fruit (nom collectif)' },
    { sv: 'bär', fr: 'baie / fruits rouges (pluriel)' },
    { sv: 'grönsaker', fr: 'légumes (pluriel)' },
    { sv: 'kött', fr: 'viande' },
    { sv: 'kyckling', fr: 'poulet' },
    { sv: 'fisk', fr: 'poisson' },
    { sv: 'potatis', fr: 'pomme de terre' },
    { sv: 'ris', fr: 'riz' },
    { sv: 'bröd', fr: 'pain' },
    { sv: 'smör', fr: 'beurre' },
    { sv: 'ost', fr: 'fromage' },
    { sv: 'mjölk', fr: 'lait' },
    { sv: 'ägg', fr: 'œuf' },
    { sv: 'vatten', fr: 'eau' },
    { sv: 'juice', fr: 'jus' },
    { sv: 'kaffe', fr: 'café' },
    { sv: 'te', fr: 'thé' },
    { sv: 'handla', fr: 'faire les courses' },
    { sv: 'affär', fr: 'magasin' },
    { sv: 'kassa', fr: 'caisse' },
    { sv: 'laga mat', fr: 'préparer à manger' }
  ],

  grammar: [
    {
      title: 'Les repas de la journée',
      html: `
<p>En suédois, il y a trois repas principaux : <b>frukost</b> (petit-déjeuner), <b>lunch</b> (déjeuner) et <b>middag</b> (dîner). Attention : <b>middag</b> est le repas du <b>soir</b>, pas celui du midi !</p>
<ul>
  <li><i>Jag <b>äter frukost</b> klockan sju.</i> — Je prends le petit-déjeuner à sept heures.</li>
  <li><i>Vi <b>äter</b> tillsammans.</i> — On mange ensemble.</li>
  <li><i>Jag <b>lagar mat</b> till middag.</i> — Je prépare à manger pour le dîner.</li>
  <li><i>Till frukost dricker jag kaffe.</i> — Au petit-déjeuner, je bois du café.</li>
</ul>
<p>Pour parler des repas, on utilise <b>äta</b> (manger) et <b>dricka</b> (boire), ou directement <i>äta frukost / äta lunch / äta middag</i>. Et ne pas oublier le <b>fika</b> : la pause café avec un gâteau, un moment sacré en Suède !</p>`
    },
    {
      title: 'Le genre en/ett et les accords avec la nourriture',
      html: `
<p>Chaque nom suédois est <b>en</b> ou <b>ett</b> : il faut apprendre le mot avec son article. Pour la nourriture :</p>
<table class="vocab-table">
  <thead><tr><th>Noms en- (un/une…)</th><th>Noms ett- (un…)</th></tr></thead>
  <tbody>
    <tr><td>en potatis (une pomme de terre)</td><td>ett ägg (un œuf)</td></tr>
    <tr><td>en tomat (une tomate)</td><td>ett äpple (une pomme)</td></tr>
    <tr><td>en morot (une carotte)</td><td>ett glas (un verre)</td></tr>
    <tr><td>en banan (une banane)</td><td>ett paket (un paquet)</td></tr>
  </tbody>
</table>
<p>Au pluriel : les noms en- prennent souvent <b>-ar</b> (<i>en potatis → två potatisar</i>), les noms ett- <b>-en</b> (<i>ett äpple → två äpplen</i>), et certains restent invariables (<i>två ägg</i>, <i>två glas</i>).</p>
<p>L’adjectif s’accorde avec le nom : nom <b>en</b> → base (<i>en <b>god</b> kaka</i>), nom <b>ett</b> → +t (<i>ett <b>gott</b> bröd</i>), pluriel et forme définie → +a (<i><b>goda</b> frukter</i>, <i>den <b>goda</b> kakan</i>).</p>`
    },
    {
      title: 'Faire les courses : lite, mycket, inga…',
      html: `
<p>Pour les quantités, pas d’article indéfini devant la nourriture :</p>
<ul>
  <li><i>Jag köper <b>lite</b> ost.</i> — J’achète un peu de fromage. (<b>lite</b> = un peu, avec les noms indénombrables)</li>
  <li><i>Vi behöver <b>mycket</b> frukt.</i> — Il nous faut beaucoup de fruits.</li>
  <li><i>Det finns <b>inte</b> mer mjölk.</i> — Il n’y a plus de lait.</li>
  <li><i>Jag har <b>inga</b> ägg.</i> — Je n’ai pas d’œufs. (<b>inga</b> = pas de / aucun, avec un nom en)</li>
</ul>
<p>Pour aller acheter : <i>Jag <b>handlar</b> i affären.</i> — Je fais les courses au magasin. À la caisse : <i><b>Kassan</b> är där borta.</i> — La caisse est là-bas. Mots utiles : <b>handla</b> (faire des courses), <b>affär</b> (magasin), <b>kassa</b> (caisse).</p>`
    },
    {
      title: 'Commander au restaurant',
      html: `
<p>Les formules magiques du restaurant :</p>
<ul>
  <li><i><b>Vad vill du ha?</b></i> — Que veux-tu ? / Que désirez-vous ? (le serveur)</li>
  <li><i><b>Jag vill ha</b> en kyckling och ris.</i> — Je voudrais un poulet et du riz.</li>
  <li><i><b>Jag tar</b> en kaffe, tack.</i> — Je prends un café, merci. (familier, très courant)</li>
  <li><i><b>Kan jag få räkningen?</b></i> — L’addition, s’il vous plaît ?</li>
  <li><i><b>Maten</b> var <b>god</b>!</i> — C’était bon ! (on complimente le serveur)</li>
</ul>
<p>« <b>Vill ha</b> » = vouloir avoir ; « <b>tar</b> » = prendre (présent du verbe « ta »). Les deux marchent parfaitement au restaurant.</p>`
    },
    {
      title: 'Les adjectifs de goût : god, söt, salt…',
      html: `
<p>Pour décrire la nourriture :</p>
<table class="vocab-table">
  <thead><tr><th>Adjectif</th><th>Français</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>god / gott / goda</b></td><td>bon / bonne / bons</td><td>en god kaka · ett gott bröd · goda frukter</td></tr>
    <tr><td><b>söt / sött / söta</b></td><td>sucré / sucrée</td><td>ett sött äpple</td></tr>
    <tr><td><b>salt / salt / salta</b></td><td>salé / salée</td><td>en salt potatis</td></tr>
    <tr><td><b>varm / varmt / varma</b></td><td>chaud / chaude</td><td>en varm middag</td></tr>
  </tbody>
</table>
<p>Les formes changent selon le genre et le nombre : en → base, ett → +t, pluriel et défini → +a. La même logique que pour les couleurs !</p>`
    },
    {
      title: 'La négation : inte, aldrig…',
      html: `
<p>Pour dire ce qu’on ne mange pas ou ce qu’on n’aime pas, on place <b>inte</b> après le verbe :</p>
<ul>
  <li><i>Jag <b>äter inte</b> kött.</i> — Je ne mange pas de viande.</li>
  <li><i>Jag <b>gillar inte</b> fisk.</i> — Je n’aime pas le poisson.</li>
  <li><i>Vi <b>dricker inte</b> kaffe på kvällen.</i> — Nous ne buvons pas de café le soir.</li>
</ul>
<p>Pour insister : <b>aldrig</b> (jamais) se place après le verbe aussi : <i>Jag <b>äter aldrig</b> godis.</i> — Je ne mange jamais de bonbons. (<b>godis</b> = bonbons, sucreries)</p>`
    }
  ],

  exercises: [
    {
      id: 'm7-1', type: 'qcm',
      prompt: 'Till ___ dricker jag kaffe och äter bröd. (petit-déjeuner)',
      options: ['frukost', 'middag', 'kvällsmat', 'lunch'],
      answer: 0,
      speakText: 'Till frukost dricker jag kaffe och äter bröd.',
      explain: '« Frukost » = petit-déjeuner. « Middag » = dîner (le soir), « lunch » = déjeuner (le midi).'
    },
    {
      id: 'm7-2', type: 'qcm',
      prompt: 'Jag köper två ___ i affären. (pommes)',
      options: ['äpplen', 'äpple', 'äpplet', 'äpplena'],
      answer: 0,
      speakText: 'Jag köper två äpplen i affären.',
      explain: '« Äpple » est un nom ett- → pluriel « äpplen » (-en). « Två » = deux.'
    },
    {
      id: 'm7-3', type: 'qcm',
      prompt: '___ kyckling är god med ris. (le poulet, défini)',
      options: ['Kycklingen', 'Kyckling', 'Kycklingar', 'Kycklinget'],
      answer: 0,
      speakText: 'Kycklingen är god med ris.',
      explain: '« Kyckling » est un nom en- → forme définie « kycklingen ».'
    },
    {
      id: 'm7-4', type: 'qcm',
      prompt: 'Jag vill ha ___ glas vatten. (un verre)',
      options: ['ett', 'en', 'den', 'mina'],
      answer: 0,
      speakText: 'Jag vill ha ett glas vatten.',
      explain: '« Glas » est un nom ett- → « ett glas ». C’est un mot-mesure pour les boissons.'
    },
    {
      id: 'm7-5', type: 'qcm',
      prompt: 'Vi handlar ___ affären på lördag. (au magasin)',
      options: ['i', 'till', 'på', 'vid'],
      answer: 0,
      speakText: 'Vi handlar i affären på lördag.',
      explain: '« Handla i affären » = faire les courses au magasin.'
    },
    {
      id: 'm7-6', type: 'qcm',
      prompt: 'Hon gillar ___ fisk. (ne… pas)',
      options: ['inte', 'ingen', 'ingenting', 'inget'],
      answer: 0,
      speakText: 'Hon gillar inte fisk.',
      explain: '« Inte » = ne… pas, après le verbe : « gillar inte » = n’aime pas.'
    },
    {
      id: 'm7-7', type: 'qcm',
      prompt: '___ potatis är god. (la pomme de terre, défini)',
      options: ['Potatisen', 'Potatis', 'Potatisar', 'Potatiset'],
      answer: 0,
      speakText: 'Potatisen är god.',
      explain: '« Potatis » est un nom en- → forme définie « potatisen ».'
    },
    {
      id: 'm7-8', type: 'qcm',
      prompt: 'På kvällen ___ vi middag. (préparons)',
      options: ['lagar', 'lagade', 'lagat', 'laga'],
      answer: 0,
      speakText: 'På kvällen lagar vi middag.',
      explain: '« Laga mat » = préparer à manger. « Lagar » = présent (vi lagar = nous préparons).'
    },
    {
      id: 'm7-9', type: 'match',
      prompt: 'Associe chaque repas ou moment à sa traduction.',
      pairs: [
        ['frukost', 'le petit-déjeuner'],
        ['lunch', 'le déjeuner'],
        ['middag', 'le dîner'],
        ['kvällsmat', 'le repas du soir'],
        ['fika', 'la pause café']
      ]
    },
    {
      id: 'm7-10', type: 'match',
      prompt: 'Associe chaque aliment à sa traduction.',
      pairs: [
        ['bröd', 'pain'],
        ['ost', 'fromage'],
        ['smör', 'beurre'],
        ['mjölk', 'lait'],
        ['ägg', 'œuf'],
        ['potatis', 'pomme de terre']
      ]
    },
    {
      id: 'm7-11', type: 'match',
      prompt: 'Associe chaque boisson à sa traduction.',
      pairs: [
        ['kaffe', 'café'],
        ['te', 'thé'],
        ['vatten', 'eau'],
        ['juice', 'jus'],
        ['mjölk', 'lait']
      ]
    },
    {
      id: 'm7-12', type: 'match',
      prompt: 'Associe chaque mot de courses à sa traduction.',
      pairs: [
        ['handla', 'faire les courses'],
        ['affär', 'magasin'],
        ['kassa', 'caisse'],
        ['köpa', 'acheter'],
        ['frukt', 'fruit']
      ]
    },
    {
      id: 'm7-13', type: 'fill',
      prompt: 'Jag ___ kött. (ne pas manger)',
      word: 'äter inte',
      bank: ['äter inte', 'dricker inte', 'gillar inte', 'handlar inte'],
      explain: '« Äter inte » = ne mange pas. « Inte » se place après le verbe.'
    },
    {
      id: 'm7-14', type: 'fill',
      prompt: 'Vi behöver ___ frukt. (beaucoup de)',
      word: 'mycket',
      bank: ['mycket', 'lite', 'inga', 'två'],
      explain: '« Mycket » = beaucoup (avec les noms indénombrables). « Lite » = un peu.'
    },
    {
      id: 'm7-15', type: 'fill',
      prompt: 'Hon vill ha ___ te, tack. (une tasse)',
      word: 'en kopp',
      bank: ['en kopp', 'ett glas', 'en skiva', 'ett paket'],
      explain: '« En kopp » = une tasse (nom en-). « Ett glas » = un verre (nom ett-).'
    },
    {
      id: 'm7-16', type: 'fill',
      prompt: 'På middagen ___ vi kyckling och potatis. (mangeons)',
      word: 'äter',
      bank: ['äter', 'dricker', 'handlar', 'lagar'],
      explain: '« Äta » → « äter » au présent. « Vi äter » = nous mangeons.'
    },
    {
      id: 'm7-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag vill ha en kyckling och ris.',
      options: [
        'Je voudrais un poulet et du riz.',
        'Je voudrais du poisson et des légumes.',
        'Je mange un poulet et du riz.',
        'Je voudrais un bœuf et du riz.'
      ],
      answer: 0,
      explain: '« Jag vill ha… » = je voudrais… ; « kyckling » = poulet, « ris » = riz.'
    },
    {
      id: 'm7-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Vi handlar mat i affären på lördag.',
      options: [
        'Nous faisons les courses au magasin samedi.',
        'Nous mangeons au magasin samedi.',
        'Nous allons au restaurant samedi.',
        'Nous faisons les courses au marché samedi.'
      ],
      answer: 0,
      explain: '« Handlar mat » = faisons les courses à manger ; « i affären » = au magasin.'
    },
    {
      id: 'm7-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Till frukost äter jag bröd och ost.',
      options: [
        'Au petit-déjeuner, je mange du pain et du fromage.',
        'Au dîner, je mange du pain et du fromage.',
        'Au petit-déjeuner, je mange du poisson et du lait.',
        'Au déjeuner, je bois du café et du thé.'
      ],
      answer: 0,
      explain: '« Till frukost » = au petit-déjeuner ; « bröd » = pain, « ost » = fromage.'
    },
    {
      id: 'm7-20', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Kaffet är varmt och gott.',
      options: [
        'Le café est chaud et bon.',
        'Le café est froid et mauvais.',
        'Le café est sucré et bon.',
        'Le thé est chaud et bon.'
      ],
      answer: 0,
      explain: '« Varmt » = chaud, « gott » = bon. « Kaffet » = le café (forme définie).'
    },
    {
      id: 'm7-21', type: 'dictee',
      prompt: 'Écoute et écris le mot (3 lettres).',
      text: 'ost',
      explain: 'O-S-T : « ost » (fromage).'
    },
    {
      id: 'm7-22', type: 'dictee',
      prompt: 'Écoute et écris le mot (4 lettres).',
      text: 'smör',
      explain: 'S-M-Ö-R : « smör » (beurre). Le « ö » se prononce comme un « eu ».'
    },
    {
      id: 'm7-23', type: 'dictee',
      prompt: 'Écoute et écris le mot (7 lettres).',
      text: 'frukost',
      explain: 'F-R-U-K-O-S-T : « frukost » (petit-déjeuner).'
    },
    {
      id: 'm7-24', type: 'translate',
      fr: 'Je voudrais un café, merci.',
      answer: 'Jag vill ha en kaffe, tack.',
      accept: ['Jag vill ha en kaffe, tack.', 'Jag vill ha en kaffe.'],
      speakText: 'Jag vill ha en kaffe, tack.',
      explain: '« Jag vill ha… » = je voudrais… ; « en kaffe » = un café (nom en-).'
    },
    {
      id: 'm7-25', type: 'translate',
      fr: 'Nous achetons du pain et du fromage.',
      answer: 'Vi köper bröd och ost.',
      accept: ['Vi köper bröd och ost.'],
      speakText: 'Vi köper bröd och ost.',
      explain: '« Köpa » → « köper » au présent. Pas d’article devant « bröd » et « ost » (noms indénombrables).'
    },
    {
      id: 'm7-26', type: 'translate',
      fr: 'Elle ne mange pas de viande.',
      answer: 'Hon äter inte kött.',
      accept: ['Hon äter inte kött.'],
      speakText: 'Hon äter inte kött.',
      explain: 'Négation : « inte » après le verbe → « äter inte ». « Kött » = viande.'
    },
    {
      id: 'm7-27', type: 'translate',
      fr: 'Le dîner est prêt à sept heures.',
      answer: 'Middagen är klar klockan sju.',
      accept: ['Middagen är klar klockan sju.'],
      speakText: 'Middagen är klar klockan sju.',
      explain: '« Middagen » = le dîner (défini) ; « klar » = prêt ; « klockan sju » = à sept heures.'
    }
  ]
};
