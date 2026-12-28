/* ============================================================
   Module 14 — Le présent parfait (har + supin)  [A2]
   ============================================================ */
window.Module14 = {
  id: '14',
  title: 'Présent parfait (har + supin)',
  intro: 'Parler de ce qui est déjà fait : « j’ai mangé », « elle a acheté », « on est allé ». Le présent parfait suédois = « har » (avoir) + le supin, la forme « passé » de l’infinitif. C’est LA tense pour raconter tes dernières actions.',

  vocab: [
    { sv: 'har jobbat', fr: 'a travaillé' },
    { sv: 'har ätit', fr: 'a mangé' },
    { sv: 'har sovit', fr: 'a dormi' },
    { sv: 'har skrivit', fr: 'a écrit' },
    { sv: 'har köpt', fr: 'a acheté' },
    { sv: 'har sett', fr: 'a vu' },
    { sv: 'har gått', fr: 'a marché / a allé' },
    { sv: 'har tagit', fr: 'a pris' },
    { sv: 'har sagt', fr: 'a dit' },
    { sv: 'har druckit', fr: 'a bu (boire)' },
    { sv: 'har varit', fr: 'a été' },
    { sv: 'har bott', fr: 'a habité' },
    { sv: 'har rest', fr: 'a voyagé' },
    { sv: 'har städat', fr: 'a fait le ménage' },
    { sv: 'har lagat', fr: 'a cuisiné' },
    { sv: 'har pratat', fr: 'a parlé' },
    { sv: 'har träffat', fr: 'a rencontré' },
    { sv: 'har läst', fr: 'a lu' },
    { sv: 'har kunnat', fr: 'a pu' },
    { sv: 'har velat', fr: 'a voulu' },
    { sv: 'har blivit', fr: 'est devenu' },
    { sv: 'har kommit', fr: 'est arrivé' }
  ],

  grammar: [
    {
      title: 'La formation : har + supin',
      html: `
<p>Le présent parfait se forme avec <b>har</b> (le verbe « avoir », conjugué) suivi du <b>supin</b> — la forme « passée » de l’infinitif. L’ordre est toujours <b>har + supin</b>, et le supin ne change pas selon la personne.</p>
<table class="vocab-table">
  <thead><tr><th>Personne</th><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>jag (je)</td><td>Jag <b>har</b> jobbat.</td><td>J’ai travaillé.</td></tr>
    <tr><td>du (tu)</td><td>Du <b>har</b> jobbat.</td><td>Tu as travaillé.</td></tr>
    <tr><td>han/hon (il/elle)</td><td>Hon <b>har</b> jobbat.</td><td>Elle a travaillé.</td></tr>
    <tr><td>vi (nous)</td><td>Vi <b>har</b> jobbat.</td><td>Nous avons travaillé.</td></tr>
    <tr><td>de (ils/elles)</td><td>De <b>har</b> jobbat.</td><td>Ils ont travaillé.</td></tr>
  </tbody>
</table>
<p>« Har » se conjugue (har, har, har, har, har) mais le <b>supin reste toujours identique</b> — c’est beaucoup plus simple que le français !</p>`
    },
    {
      title: 'Les supins réguliers : -at, -it, -tt, -t',
      html: `
<p>La plupart des verbes forment leur supin de façon très régulière :</p>
<table class="vocab-table">
  <thead><tr><th>Infinitif</th><th>Supin</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>jobba (travailler)</td><td>jobb<b>at</b></td><td>travaillé</td></tr>
    <tr><td>köpa (acheter)</td><td>kö<b>pt</b></td><td>acheté</td></tr>
    <tr><td>städa (ménager)</td><td>stä<b>dat</b></td><td>fait le ménage</td></tr>
    <tr><td>laga (cuisiner)</td><td>lag<b>at</b></td><td>cuisiné</td></tr>
    <tr><td>äta (manger)</td><td>ät<b>it</b></td><td>mangé</td></tr>
    <tr><td>sova (dormir)</td><td>sov<b>it</b></td><td>dormi</td></tr>
    <tr><td>skriva (écrire)</td><td>skriv<b>it</b></td><td>écrit</td></tr>
    <tr><td>läsa (lire)</td><td>lä<b>st</b></td><td>lu</td></tr>
    <tr><td>bo (habiter)</td><td>b<b>ott</b></td><td>habité</td></tr>
    <tr><td>resa (voyager)</td><td>re<b>st</b></td><td>voyagé</td></tr>
  </tbody>
</table>
<p>Les marques les plus fréquentes : <b>-at</b> (jobba→jobbat), <b>-it</b> (äta→ätit), <b>-tt</b> (sova→sovit, bo→bott) et <b>-t</b> (köpa→köpt).</p>`
    },
    {
      title: 'Les supins irréguliers à connaître',
      html: `
<p>Quelques verbes très courants ont un supin à part — apprends-les par cœur :</p>
<table class="vocab-table">
  <thead><tr><th>Infinitif</th><th>Supin</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>gå (aller, marcher)</td><td>g<b>ått</b></td><td>allé / marché</td></tr>
    <tr><td>se (voir)</td><td>s<b>ett</b></td><td>vu</td></tr>
    <tr><td>ta (prendre)</td><td>ta<b>git</b></td><td>pris</td></tr>
    <tr><td>säga (dire)</td><td>s<b>agt</b></td><td>dit</td></tr>
    <tr><td>dricka (boire)</td><td>druc<b>kit</b></td><td>bu</td></tr>
    <tr><td>ha (avoir)</td><td>h<b>aft</b></td><td>eu</td></tr>
    <tr><td>vara (être)</td><td>v<b>arit</b></td><td>été</td></tr>
    <tr><td>bli (devenir)</td><td>bl<b>ivit</b></td><td>devenu</td></tr>
    <tr><td>komma (arriver, venir)</td><td>ko<b>mmitt</b></td><td>arrivé</td></tr>
    <tr><td>kunna (pouvoir)</td><td>ku<b>nna</b>t</td><td>pu</td></tr>
    <tr><td>vilja (vouloir)</td><td>v<b>elat</b></td><td>voulu</td></tr>
  </tbody>
</table>
<p>Regardes le groupe « -ick/-ar/-ör » qui passe à <b>-uck/-urt/-urt</b> au supin : <i>dricka→druckit</i> (bu), <i>bära→burit</i> (porté), <i>bryta→brutit</i> (cassé).</p>`
    },
    {
      title: 'Présent parfait ou passé simple ?',
      html: `
<p>En suédois, le présent parfait sert surtout pour des actions <b>récentes</b> ou sans moment précis. Pour des actions finies à un moment précis du passé, on utilise souvent le passé simple (déjà vu au module 6).</p>
<ul>
  <li><i>Jag <b>har ätit</b>.</i> — J’ai mangé. (récemment, sans dire quand)</li>
  <li><i>Jag <b>ät</b> frukost <b>i morse</b>.</i> — J’ai mangé (pris) mon petit-déjeuner ce matin. (moment précis → passé simple « åt »)</li>
  <li><i>Har du <b>sett</b> den nya filmen?</i> — Tu as vu le nouveau film ?</li>
  <li><i>Jag <b>såg</b> filmen i går.</i> — J’ai vu le film hier. (i går → passé simple « såg »)</li>
</ul>
<p>Le présent parfait est aussi très utilisé dans les questions du type « Har du…? » (As-tu… ?).</p>`
    }
  ],

  exercises: [
    {
      id: 'm14-1', type: 'qcm',
      prompt: 'Jag ___ ätit frukost. (j’ai mangé)',
      options: ['har', 'är', 'ska', 'vill'],
      answer: 0,
      speakText: 'Jag har ätit frukost.',
      explain: 'Présent parfait = « har » + supin. « Har ätit » = j’ai mangé.'
    },
    {
      id: 'm14-2', type: 'qcm',
      prompt: 'Hon ___ bott i Stockholm i tre år. (a habité)',
      options: ['har', 'är', 'var', 'ska'],
      answer: 0,
      speakText: 'Hon har bott i Stockholm i tre år.',
      explain: '« Har bott » = a habité (har + supin de « bo » = bott). « Var » serait le passé simple.'
    },
    {
      id: 'm14-3', type: 'qcm',
      prompt: 'Vi ___ sett den filmen. (avons vu)',
      options: ['har', 'är', 'var', 'vill'],
      answer: 0,
      speakText: 'Vi har sett den filmen.',
      explain: '« Har sett » = avons vu. Le supin de « se » (voir) est irrégulier : sett.'
    },
    {
      id: 'm14-4', type: 'qcm',
      prompt: 'Jag har ___ en ny bil. (acheté)',
      options: ['köpt', 'köper', 'köpa', 'köpte'],
      answer: 0,
      speakText: 'Jag har köpt en ny bil.',
      explain: 'Après « har », on utilise le supin : « köpt ». « Köper » = présent, « köpa » = infinitif.'
    },
    {
      id: 'm14-5', type: 'qcm',
      prompt: 'Hon har ___ mycket. (mangé)',
      options: ['ätit', 'äter', 'ät', 'ätade'],
      answer: 0,
      speakText: 'Hon har ätit mycket.',
      explain: '« Äta » → supin « ätit ». « Äter » = présent, « åt » = passé simple.'
    },
    {
      id: 'm14-6', type: 'qcm',
      prompt: 'Vi har ___ den filmen. (vu)',
      options: ['sett', 'ser', 'såg', 'se'],
      answer: 0,
      speakText: 'Vi har sett den filmen.',
      explain: '« Se » (voir) → supin irrégulier « sett ». « Såg » = passé simple.'
    },
    {
      id: 'm14-7', type: 'qcm',
      prompt: 'Jag har ___ hela natten. (dormi)',
      options: ['sovit', 'sover', 'sova', 'sov'],
      answer: 0,
      speakText: 'Jag har sovit hela natten.',
      explain: '« Sova » → supin « sovit ». « Sov » = passé simple.'
    },
    {
      id: 'm14-8', type: 'qcm',
      prompt: 'De har ___ en bra lägenhet. (trouvé)',
      options: ['hittat', 'hittar', 'hitta', 'hittade'],
      answer: 0,
      speakText: 'De har hittat en bra lägenhet.',
      explain: '« Hitta » (trouver) → supin « hittat ».'
    },
    {
      id: 'm14-9', type: 'match',
      prompt: 'Associe chaque verbe à sa traduction.',
      pairs: [
        ['jobba', 'travailler'],
        ['äta', 'manger'],
        ['sova', 'dormir'],
        ['skriva', 'écrire'],
        ['köpa', 'acheter'],
        ['läsa', 'lire'],
        ['bo', 'habiter'],
        ['resa', 'voyager']
      ]
    },
    {
      id: 'm14-10', type: 'match',
      prompt: 'Associe chaque infinitif à son supin.',
      pairs: [
        ['jobba', 'jobbat'],
        ['äta', 'ätit'],
        ['sova', 'sovit'],
        ['skriva', 'skrivit'],
        ['köpa', 'köpt'],
        ['läsa', 'läst'],
        ['bo', 'bott'],
        ['resa', 'rest']
      ]
    },
    {
      id: 'm14-11', type: 'match',
      prompt: 'Associe chaque verbe irrégulier à son supin.',
      pairs: [
        ['gå', 'gått'],
        ['se', 'sett'],
        ['ta', 'tagit'],
        ['säga', 'sagt'],
        ['dricka', 'druckit'],
        ['ha', 'haft'],
        ['vara', 'varit'],
        ['bli', 'blivit']
      ]
    },
    {
      id: 'm14-12', type: 'match',
      prompt: 'Associe chaque phrase à sa traduction.',
      pairs: [
        ['Jag har ätit.', 'J’ai mangé.'],
        ['Hon har bott i Stockholm.', 'Elle a habité à Stockholm.'],
        ['Vi har sett filmen.', 'Nous avons vu le film.'],
        ['De har köpt en bil.', 'Ils ont acheté une voiture.'],
        ['Jag har sovit hela dagen.', 'J’ai dormi toute la journée.'],
        ['Jag har varit sjuk.', 'J’ai été malade.']
      ]
    },
    {
      id: 'm14-13', type: 'fill',
      prompt: 'Jag ___ ätit frukost. (avoir)',
      word: 'har',
      bank: ['har', 'är', 'ska', 'vill'],
      explain: 'Le présent parfait se construit avec « har » (avoir), identique pour toutes les personnes.'
    },
    {
      id: 'm14-14', type: 'fill',
      prompt: 'Hon ___ bott i Paris. (avoir)',
      word: 'har',
      bank: ['har', 'var', 'är', 'ska'],
      explain: '« Har bott » = a habité. « Var » est le passé simple de « vara », pas l’auxiliaire du présent parfait.'
    },
    {
      id: 'm14-15', type: 'fill',
      prompt: 'Vi har ___ (äta) mycket.',
      word: 'ätit',
      bank: ['ätit', 'äter', 'ät', 'ätade'],
      explain: '« Äta » → supin « ätit ».'
    },
    {
      id: 'm14-16', type: 'fill',
      prompt: 'De har ___ (se) en bra film.',
      word: 'sett',
      bank: ['sett', 'ser', 'såg', 'se'],
      explain: '« Se » (voir) → supin irrégulier « sett ».'
    },
    {
      id: 'm14-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag har ätit frukost.',
      options: [
        'J’ai mangé le petit-déjeuner.',
        'Je vais manger le petit-déjeuner.',
        'Je mange le petit-déjeuner.',
        'J’ai dormi toute la matinée.'
      ],
      answer: 0,
      explain: '« Har ätit » = j’ai mangé (présent parfait), « frukost » = petit-déjeuner.'
    },
    {
      id: 'm14-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Hon har bott i Stockholm i tre år.',
      options: [
        'Elle a habité à Stockholm pendant trois ans.',
        'Elle habite à Stockholm.',
        'Elle ira à Stockholm.',
        'Elle a acheté une maison.'
      ],
      answer: 0,
      explain: '« Har bott » = a habité (har + supin de « bo » = bott). « I tre år » = pendant trois ans.'
    },
    {
      id: 'm14-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Har du sett den nya filmen?',
      options: [
        'As-tu vu le nouveau film ?',
        'Tu vas voir le nouveau film ?',
        'Tu vois le nouveau film ?',
        'As-tu aimé le nouveau film ?'
      ],
      answer: 0,
      explain: 'Question au présent parfait : « Har du sett…? » = As-tu vu… ?'
    },
    {
      id: 'm14-20', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Vi har rest till Sverige i juli.',
      options: [
        'Nous avons voyagé en Suède en juillet.',
        'Nous voyageons en Suède en juillet.',
        'Nous irons en Suède en juillet.',
        'Nous avons vu la Suède en juillet.'
      ],
      answer: 0,
      explain: '« Har rest » = avons voyagé (har + supin de « resa » = rest). « Till Sverige » = en Suède.'
    },
    {
      id: 'm14-21', type: 'dictee',
      prompt: 'Écoute et écris le supin de « jobba » (7 lettres).',
      text: 'jobbat',
      explain: 'J-O-B-B-A-T : « jobbat » (travaillé).'
    },
    {
      id: 'm14-22', type: 'dictee',
      prompt: 'Écoute et écris le supin de « se » (4 lettres).',
      text: 'sett',
      explain: 'S-E-T-T : « sett » (vu). Supin irrégulier de « se » (voir).'
    },
    {
      id: 'm14-23', type: 'dictee',
      prompt: 'Écoute et écris le supin de « köpa » (4 lettres).',
      text: 'köpt',
      explain: 'K-Ö-P-T : « köpt » (acheté). Note la lettre « ö ».'
    },
    {
      id: 'm14-24', type: 'translate',
      fr: 'J’ai travaillé.',
      answer: 'Jag har jobbat.',
      accept: ['Jag har jobbat.'],
      speakText: 'Jag har jobbat.',
      explain: '« Har jobbat » = j’ai travaillé (har + supin de « jobba »).'
    },
    {
      id: 'm14-25', type: 'translate',
      fr: 'Elle a acheté une voiture.',
      answer: 'Hon har köpt en bil.',
      accept: ['Hon har köpt en bil.'],
      speakText: 'Hon har köpt en bil.',
      explain: '« Har köpt » = a acheté, « en bil » = une voiture.'
    },
    {
      id: 'm14-26', type: 'translate',
      fr: 'Nous avons vu un bon film.',
      answer: 'Vi har sett en bra film.',
      accept: ['Vi har sett en bra film.'],
      speakText: 'Vi har sett en bra film.',
      explain: '« Har sett » = avons vu, « en bra film » = un bon film.'
    },
    {
      id: 'm14-27', type: 'translate',
      fr: 'Il a habité à Paris.',
      answer: 'Han har bott i Paris.',
      accept: ['Han har bott i Paris.'],
      speakText: 'Han har bott i Paris.',
      explain: '« Har bott » = a habité (har + supin de « bo » = bott), « i Paris » = à Paris.'
    },
    {
      id: 'm14-28', type: 'translate',
      fr: 'As-tu déjà mangé ?',
      answer: 'Har du redan ätit?',
      accept: ['Har du redan ätit?', 'Har du ätit?'],
      speakText: 'Har du redan ätit?',
      explain: '« Har du…? » = As-tu… ? (question au présent parfait), « redan » = déjà, « ätit » = mangé.'
    }
  ]
};
