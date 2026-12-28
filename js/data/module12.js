/* ============================================================
   Module 12 — Voyage et météo
   ============================================================ */
window.Module12 = {
  id: '12',
  title: 'Voyage & météo',
  intro: 'Parler du temps qu’il fait, de l’avion, du train, de l’hôtel. Tout le vocabulaire pour voyager en Suède : aéroport, billets, bagages, et les classiques du suédois « det är varmt » et « det regnar ».',

  vocab: [
    { sv: 'pass', fr: 'passeport' },
    { sv: 'biljett', fr: 'billet' },
    { sv: 'bagage', fr: 'bagages' },
    { sv: 'handbagage', fr: 'bagage cabine' },
    { sv: 'avgång', fr: 'départ' },
    { sv: 'ankomst', fr: 'arrivée' },
    { sv: 'terminal', fr: 'terminal' },
    { sv: 'flyg', fr: 'avion / vol' },
    { sv: 'hyrbil', fr: 'voiture de location' },
    { sv: 'hotell', fr: 'hôtel' },
    { sv: 'rum', fr: 'chambre' },
    { sv: 'säng', fr: 'lit' },
    { sv: 'toalett', fr: 'toilettes' },
    { sv: 'väder', fr: 'temps / météo' },
    { sv: 'sol', fr: 'soleil' },
    { sv: 'regn', fr: 'pluie' },
    { sv: 'snö', fr: 'neige' },
    { sv: 'moln', fr: 'nuages' },
    { sv: 'vind', fr: 'vent' },
    { sv: 'varmt', fr: 'chaud (il fait)' },
    { sv: 'kallt', fr: 'froid (il fait)' },
    { sv: 'soligt', fr: 'ensoleillé' },
    { sv: 'regnigt', fr: 'pluvieux' },
    { sv: 'molnigt', fr: 'nuageux' },
    { sv: 'det regnar', fr: 'il pleut' },
    { sv: 'det snöar', fr: 'il neige' },
    { sv: 'resa', fr: 'voyage' },
    { sv: 'åka på resa', fr: 'partir en voyage' }
  ],

  grammar: [
    {
      title: 'Parler de la météo : det är + adjectif',
      html: `
<p>Comme « det » (ce) est neutre, les adjectifs météo prennent la <b>forme ett- (-t)</b> :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Det är <b>varmt</b>.</td><td>Il fait chaud.</td></tr>
    <tr><td>Det är <b>kallt</b>.</td><td>Il fait froid.</td></tr>
    <tr><td>Det är <b>soligt</b>.</td><td>Il fait du soleil / c’est ensoleillé.</td></tr>
    <tr><td>Det är <b>regnigt</b>.</td><td>Il fait pluvieux.</td></tr>
    <tr><td>Det är <b>molnigt</b>.</td><td>Il est nuageux.</td></tr>
    <tr><td>Vädret är <b>fint</b>.</td><td>Il fait beau.</td></tr>
  </tbody>
</table>
<p>Pour demander : <i><b>Hur är vädret?</b></i> (Comment est le temps ?) · <i>Hur är vädret <b>idag</b>?</i> (Comment est le temps aujourd’hui ?)</p>`
    },
    {
      title: 'Il pleut, il neige, il vente : les verbes météo',
      html: `
<p>Avec un sujet « det », les verbes météo sont très simples :</p>
<ul>
  <li><i>Det <b>regnar</b>.</i> — Il pleut.</li>
  <li><i>Det <b>snöar</b>.</i> — Il neige.</li>
  <li><i>Det <b>blåser</b>.</i> — Il vente.</li>
</ul>
<p>Le substantif est utile aussi : « <b>sol</b> » (soleil), « <b>regn</b> » (pluie), « <b>snö</b> » (neige), « <b>moln</b> » (nuages), « <b>vind</b> » (vent) :</p>
<ul>
  <li><i>Vi väntar på <b>sol</b>.</i> — Nous attendons le soleil.</li>
  <li><i>Det är mycket <b>regn</b> i november.</i> — Il pleut beaucoup en novembre.</li>
</ul>`
    },
    {
      title: 'À l’aéroport et à l’hôtel',
      html: `
<p>Les phrases indispensables :</p>
<ul>
  <li><i><b>Jag vill ha</b> ett rum med två sängar.</i> — Je voudrais une chambre avec deux lits.</li>
  <li><i>Jag vill <b>checka in</b> mitt bagage.</i> — Je voudrais enregistrer mes bagages.</li>
  <li><i><b>Var är</b> toaletten?</i> — Où sont les toilettes ?</li>
  <li><i>Min biljett <b>kostar</b> 500 kronor.</i> — Mon billet coûte 500 couronnes.</li>
  <li><i>Tåget har <b>avgång</b> kl. 14.30.</i> — Le train part à 14h30.</li>
</ul>
<p>« <b>Avgång</b> » = départ, « <b>ankomst</b> » = arrivée : tu les verras partout sur les panneaux. « <b>Handbagage</b> » = bagage cabine (le bagage que tu gardes avec toi).</p>`
    }
  ],

  exercises: [
    {
      id: 'm12-1', type: 'qcm',
      prompt: 'I Sverige är det ___ i juli. (ensoleillé)',
      options: ['soligt', 'kallt', 'regnigt', 'molnigt'],
      answer: 0,
      speakText: 'I Sverige är det soligt i juli.',
      explain: '« Soligt » = ensoleillé. Forme ett- après « är » (sujet « det » neutre).'
    },
    {
      id: 'm12-2', type: 'qcm',
      prompt: 'Det ___ just nu. (il pleut)',
      options: ['regnar', 'snöar', 'blåser', 'solar'],
      answer: 0,
      speakText: 'Det regnar just nu.',
      explain: '« Det regnar » = il pleut. Le verbe météo prend la marque -ar au présent.'
    },
    {
      id: 'm12-3', type: 'qcm',
      prompt: 'På vintern är det ___ i Stockholm. (froid)',
      options: ['kallt', 'varmt', 'soligt', 'varma'],
      answer: 0,
      speakText: 'På vintern är det kallt i Stockholm.',
      explain: '« Kallt » = froid (forme ett-). « Vintern » = l’hiver.'
    },
    {
      id: 'm12-4', type: 'qcm',
      prompt: '___ rum är stort. (Ma chambre — « rum » est ett-)',
      options: ['Mitt', 'Min', 'Mina', 'Mitte'],
      answer: 0,
      speakText: 'Mitt rum är stort.',
      explain: '« Rum » est un nom ett- → possessif « mitt » (pas « min » qui est pour les noms en-).'
    },
    {
      id: 'm12-5', type: 'qcm',
      prompt: 'Var är ___? (le passeport, défini)',
      options: ['passet', 'passen', 'pass', 'passa'],
      answer: 0,
      speakText: 'Var är passet?',
      explain: '« Pass » est ett- → forme définie « passet ». « Var är passet? » = Où est le passeport ?'
    },
    {
      id: 'm12-6', type: 'qcm',
      prompt: 'Tåget har ___ kl. 14.30. (départ)',
      options: ['avgång', 'ankomst', 'resa', 'biljett'],
      answer: 0,
      speakText: 'Tåget har avgång klockan fjorton trettio.',
      explain: '« Avgång » = départ, « ankomst » = arrivée. « Har avgång » = part.'
    },
    {
      id: 'm12-7', type: 'qcm',
      prompt: 'Comment dit-on « Comment est le temps ? »',
      options: ['Hur är vädret?', 'Vad är vädret?', 'Hur väder är det?', 'Var är vädret?'],
      answer: 0,
      speakText: 'Hur är vädret?',
      explain: '« Hur är vädret? » = Comment est le temps ? Question en « hur » + verbe + sujet.'
    },
    {
      id: 'm12-8', type: 'qcm',
      prompt: 'Jag vill ___ mitt bagage. (enregistrer)',
      options: ['checka in', 'checka ut', 'köpa', 'sova'],
      answer: 0,
      speakText: 'Jag vill checka in mitt bagage.',
      explain: '« Checka in » = enregistrer (bagages) / faire sa valise d’enregistrement. « Checka ut » = défaire / sortir.'
    },
    {
      id: 'm12-9', type: 'match',
      prompt: 'Associe chaque élément météo à sa traduction.',
      pairs: [['sol', 'soleil'], ['regn', 'pluie'], ['snö', 'neige'], ['moln', 'nuages'], ['vind', 'vent']]
    },
    {
      id: 'm12-10', type: 'match',
      prompt: 'Associe chaque adjectif météo à sa traduction.',
      pairs: [['varmt', 'chaud'], ['kallt', 'froid'], ['soligt', 'ensoleillé'], ['regnigt', 'pluvieux'], ['molnigt', 'nuageux']]
    },
    {
      id: 'm12-11', type: 'match',
      prompt: 'Associe chaque mot du voyage à sa traduction.',
      pairs: [['pass', 'passeport'], ['biljett', 'billet'], ['bagage', 'bagages'], ['avgång', 'départ'], ['ankomst', 'arrivée'], ['hotell', 'hôtel']]
    },
    {
      id: 'm12-12', type: 'fill',
      prompt: 'Det är ___ i mars. (froid)',
      word: 'kallt',
      bank: ['kallt', 'varmt', 'soligt', 'kalla'],
      explain: '« Kallt » = froid (forme ett- après « det är »).'
    },
    {
      id: 'm12-13', type: 'fill',
      prompt: 'Jag har ___ bagage. (léger)',
      word: 'lätt',
      bank: ['lätt', 'lätta', 'lättare', 'lättast'],
      explain: 'Devant un nom sans article, l’adjectif reste à la base : « lätt bagage » = bagage léger.'
    },
    {
      id: 'm12-14', type: 'fill',
      prompt: 'Jag åker ___ tåg till Göteborg. (en train)',
      word: 'med',
      bank: ['med', 'till', 'på', 'om'],
      explain: '« Åka med tåg » = aller en train. « Med » = avec / en (moyen de transport).'
    },
    {
      id: 'm12-15', type: 'fill',
      prompt: 'Vädret är ___ i augusti. (ensoleillé)',
      word: 'soligt',
      bank: ['soligt', 'solig', 'soliga', 'soligast'],
      explain: '« Vädret » est ett- (défini) → « soligt ». « Sol » = soleil.'
    },
    {
      id: 'm12-16', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Det är varmt och soligt idag.',
      options: [
        'Il fait chaud et ensoleillé aujourd’hui.',
        'Il fait froid et nuageux aujourd’hui.',
        'Il pleut aujourd’hui.',
        'Il fait doux ce soir.'
      ],
      answer: 0,
      explain: '« Varmt och soligt » = chaud et ensoleillé. « Idag » = aujourd’hui.'
    },
    {
      id: 'm12-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Var är toaletten?',
      options: [
        'Où sont les toilettes ?',
        'Où est la billetterie ?',
        'Où est le terminal ?',
        'Où est la chambre ?'
      ],
      answer: 0,
      explain: '« Toalett » = toilettes (forme définie « toaletten »). « Var är…? » = Où est… ?'
    },
    {
      id: 'm12-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Det regnar mycket i november.',
      options: [
        'Il pleut beaucoup en novembre.',
        'Il neige beaucoup en novembre.',
        'Il fait beau en novembre.',
        'Il vente beaucoup en novembre.'
      ],
      answer: 0,
      explain: '« Det regnar » = il pleut. « Mycket » = beaucoup. « I november » = en novembre.'
    },
    {
      id: 'm12-19', type: 'dictee',
      prompt: 'Écoute et écris le mot (4 lettres).',
      text: 'säng',
      explain: 'S-Ä-N-G : « säng » (lit).'
    },
    {
      id: 'm12-20', type: 'dictee',
      prompt: 'Écoute et écris le mot (4 lettres).',
      text: 'regn',
      explain: 'R-E-G-N : « regn » (pluie).'
    },
    {
      id: 'm12-21', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'bagage',
      explain: 'B-A-G-A-G-E : « bagage » (bagages).'
    },
    {
      id: 'm12-22', type: 'translate',
      fr: 'Il fait froid aujourd’hui.',
      answer: 'Det är kallt idag.',
      accept: ['Det är kallt idag.'],
      speakText: 'Det är kallt idag.',
      explain: '« Det är kallt » = il fait froid. Forme ett- de « kall ».'
    },
    {
      id: 'm12-23', type: 'translate',
      fr: 'Où est le terminal de départ ?',
      answer: 'Var är avgångsterminalen?',
      accept: ['Var är avgångsterminalen?'],
      speakText: 'Var är avgångsterminalen?',
      explain: '« Avgång » = départ + « terminal » = « avgångsterminal », défini : « avgångsterminalen ».'
    },
    {
      id: 'm12-24', type: 'translate',
      fr: 'Mes bagages sont lourds.',
      answer: 'Mitt bagage är tungt.',
      accept: ['Mitt bagage är tungt.'],
      speakText: 'Mitt bagage är tungt.',
      explain: '« Bagage » est ett- → « mitt » (mes, neutre) et « tungt » (forme ett-).'
    },
    {
      id: 'm12-25', type: 'translate',
      fr: 'Je voudrais une chambre avec deux lits.',
      answer: 'Jag vill ha ett rum med två sängar.',
      accept: ['Jag vill ha ett rum med två sängar.'],
      speakText: 'Jag vill ha ett rum med två sängar.',
      explain: '« Jag vill ha » = je voudrais. « Rum » est ett- → « ett rum ». « Sängar » = lits (pluriel).'
    }
  ]
};
