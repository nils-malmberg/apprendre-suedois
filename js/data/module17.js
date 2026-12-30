/* ============================================================
   Module 17 — Boende & comparison  [A2]
   ============================================================ */
window.Module17 = {
  id: '17',
  title: 'Boende & comparison',
  intro: 'Se loger, décrire et comparer un logement : « jag bor i en lägenhet » (j’habite dans un appartement), « billigare än » (moins cher que), « den största lägenheten » (l’appartement le plus grand). Le vocabulaire de la maison, les comparatifs et les superlatifs en suédois.',

  vocab: [
    { sv: 'ett hus', fr: 'une maison' },
    { sv: 'en lägenhet', fr: 'un appartement' },
    { sv: 'en villa', fr: 'une villa' },
    { sv: 'ett radhus', fr: 'une maison en rangée' },
    { sv: 'ett sovrum', fr: 'une chambre' },
    { sv: 'ett vardagsrum', fr: 'un salon' },
    { sv: 'ett kök', fr: 'une cuisine' },
    { sv: 'ett badrum', fr: 'une salle de bain' },
    { sv: 'en balkong', fr: 'un balcon' },
    { sv: 'en trädgård', fr: 'un jardin' },
    { sv: 'en hyra', fr: 'un loyer' },
    { sv: 'bo', fr: 'habiter, résider' },
    { sv: 'ett boende', fr: 'un logement' },
    { sv: 'ett läge', fr: 'un emplacement' },
    { sv: 'centralt', fr: 'central (au centre)' },
    { sv: 'rymligt', fr: 'spacieux' },
    { sv: 'mörkt', fr: 'sombre' },
    { sv: 'ljust', fr: 'lumineux' },
    { sv: 'billigt', fr: 'pas cher' },
    { sv: 'dyrt', fr: 'cher' },
    { sv: 'nära', fr: 'près' },
    { sv: 'långt ifrån', fr: 'loin de' },
    { sv: 'pendla', fr: 'navetter, faire des allers-retours' },
    { sv: 'ett arbetsrum', fr: 'un bureau (pièce)' },
    { sv: 'en soffa', fr: 'un canapé' },
    { sv: 'en toalett', fr: 'des toilettes' }
  ],

  grammar: [
    {
      title: 'Le logement : les mots et leur genre',
      html: `
<p>Les types de logement et les pièces, avec leur genre. Le genre est indispensable pour les adjectifs et les pronoms (den/det) :</p>
<table class="vocab-table">
  <thead><tr><th>Mot</th><th>Genre</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>ett hus</td><td>ett</td><td>une maison</td></tr>
    <tr><td>en lägenhet</td><td>en</td><td>un appartement</td></tr>
    <tr><td>ett radhus</td><td>ett</td><td>une maison en rangée</td></tr>
    <tr><td>ett sovrum</td><td>ett</td><td>une chambre</td></tr>
    <tr><td>ett vardagsrum</td><td>ett</td><td>un salon</td></tr>
    <tr><td>ett kök</td><td>ett</td><td>une cuisine</td></tr>
    <tr><td>ett badrum</td><td>ett</td><td>une salle de bain</td></tr>
    <tr><td>en balkong</td><td>en</td><td>un balcon</td></tr>
    <tr><td>en trädgård</td><td>en</td><td>un jardin</td></tr>
  </tbody>
</table>
<p>Le verbe <b>bo</b> (habiter) se construit toujours avec <b>i</b> : <b>Jag bor i en lägenhet</b> (j’habite dans un appartement), <b>Vi bor i ett hus med trädgård</b> (nous habitons dans une maison avec jardin).</p>
<p>Pour parler du loyer : <b>Hur hög är hyran?</b> (combien est élevé le loyer ?) ou <b>Vad kostar hyran?</b> (combien coûte le loyer ?). Réponse : <b>Hyran är nio tusen kronor i månaden.</b></p>`
    },
    {
      title: 'Le comparatif : -are et mer',
      html: `
<p>Pour comparer deux choses, on ajoute <b>-are</b> à l’adjectif (forme de base) :</p>
<table class="vocab-table">
  <thead><tr><th>Base</th><th>Comparatif</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>billig (pas cher)</td><td>billiga<b>re</b></td><td>moins cher</td></tr>
    <tr><td>stor (grand)</td><td>sto<b>rre</b></td><td>plus grand</td></tr>
    <tr><td>lång (long)</td><td>läng<b>re</b></td><td>plus long</td></tr>
    <tr><td>gammal (vieux)</td><td>gammal<b>re</b></td><td>plus vieux</td></tr>
    <tr><td>ny (nouveau)</td><td>ny<b>are</b></td><td>plus nouveau</td></tr>
  </tbody>
</table>
<p>Attention : certains adjectifs sont <b>irréguliers</b> et il faut les apprendre par cœur :</p>
<table class="vocab-table">
  <thead><tr><th>Base</th><th>Comparatif</th><th>Superlatif</th></tr></thead>
  <tbody>
    <tr><td>bra (bien, bon)</td><td>b<b>ättre</b></td><td>b<b>äst</b></td></tr>
    <tr><td>god (bon)</td><td>bättre</td><td>bäst</td></tr>
    <tr><td>mycket (beaucoup)</td><td><b>mer</b></td><td><b>mest</b></td></tr>
    <tr><td>lång (long)</td><td>längre</td><td>längst</td></tr>
    <tr><td>nära (près)</td><td>närmare</td><td>närmast</td></tr>
  </tbody>
</table>
<p>Exemples : <b>Den nya lägenheten är dyrare än den gamla.</b> (le nouvel appartement est plus cher que l’ancien.) — <b>Jag har mer tid nu.</b> (j’ai plus de temps maintenant.)</p>`
    },
    {
      title: 'Comparer : än, lika … som, inte lika … som',
      html: `
<p>Pour dire « que » dans une comparaison, on utilise <b>än</b> :</p>
<ul>
<li><b>Mitt hus är större än ditt.</b> — ma maison est plus grande que la tienne.</li>
<li><b>Hyran är billigare än den i stan.</b> — le loyer est moins cher que celui en ville.</li>
<li><b>Stockholm är mycket större än Uppsala.</b> — Stockholm est beaucoup plus grand qu’Uppsala.</li>
</ul>
<p>Pour dire « aussi … que », utilise <b>lika … som</b>, et pour « moins … que » (au sens de « pas aussi »), <b>inte lika … som</b> :</p>
<ul>
<li><b>Lägenheten är lika rymlig som huset.</b> — l’appartement est aussi spacieux que la maison.</li>
<li><b>Min trädgård är inte lika stor som din.</b> — mon jardin n’est pas aussi grand que le tien.</li>
<li><b>Pendeltåget är snabbare än bussen.</b> — le train de navette est plus rapide que le bus.</li>
</ul>
<p>Avec un verbe, on utilise <b>att</b> + infinitif : <b>Det är billigare att bo på landet än i stan.</b> (il est moins cher de vivre à la campagne qu’en ville.)</p>`
    },
    {
      title: 'Le superlatif : den / det / de … -ast',
      html: `
<p>Le superlatif (« le / la plus … ») se forme avec <b>-ast</b>, et on ajoute un déterminant devant : <b>den</b> (mots en « en »), <b>det</b> (mots en « ett »), <b>de</b> (pluriel) :</p>
<table class="vocab-table">
  <thead><tr><th>Adjectif</th><th>Superlatif</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td>billig</td><td>billigast</td><td><b>Den</b> billigaste lägenheten (l’appartement le moins cher)</td></tr>
    <tr><td>stor</td><td>störst</td><td><b>Det</b> största huset (la maison la plus grande)</td></tr>
    <tr><td>bra</td><td>bäst</td><td><b>Det</b> bästa boendet (le logement le meilleur)</td></tr>
    <tr><td>mycket</td><td>mest</td><td><b>Den</b> mest centrala platsen (l’emplacement le plus central)</td></tr>
  </tbody>
</table>
<p>Après <b>den / det / de</b>, l’adjectif prend toujours <b>-a</b> : <b>den billigaste lägenheten</b>, <b>det största huset</b>, <b>de bästa lägenheterna</b>. Sans déterminant (attribut), le superlatif reste en -ast : <b>Vilken lägenhet är billigest?</b> — <b>Den är billigest.</b></p>`
    },
    {
      title: 'Rappel : l’accord des adjectifs',
      html: `
<p>Avant un nom, l’adjectif s’accorde avec le genre et le nombre. Regarde le mot « stor » (grand) avec « hus » (ett) et « lägenhet » (en) :</p>
<table class="vocab-table">
  <thead><tr><th>Forme</th><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>mot en « en », indéfini</td><td>en <b>stor</b> lägenhet</td><td>un grand appartement</td></tr>
    <tr><td>mot en « ett », indéfini</td><td>ett <b>stort</b> hus</td><td>une grande maison</td></tr>
    <tr><td>défini, singulier</td><td>den <b>stora</b> lägenheten</td><td>le grand appartement</td></tr>
    <tr><td>défini, singulier</td><td>det <b>stora</b> huset</td><td>la grande maison</td></tr>
    <tr><td>pluriel, indéfini</td><td><b>stora</b> lägenheter</td><td>de grands appartements</td></tr>
    <tr><td>pluriel, défini</td><td>de <b>stora</b> lägenheterna</td><td>les grands appartements</td></tr>
  </tbody>
</table>
<p>Règle simple : après <b>en</b> (indéfini) → forme de base (<b>stor</b>) ; après <b>ett</b> (indéfini) → <b>-t</b> (<b>stort</b>) ; au défini et au pluriel → <b>-a</b> (<b>stora</b>). L’adjectif après « är » sans déterminant reste à la forme de base ou au neutre : <b>Lägenheten är rymlig.</b></p>`
    },
    {
      title: 'Décrire un logement',
      html: `
<p>Pour décrire, utilise <b>det är</b> + adjectif, ou <b>… är + adjectif</b> :</p>
<ul>
<li><b>Lägenheten är ljus och rymlig.</b> — l’appartement est lumineux et spacieux.</li>
<li><b>Det är mörkt i köket.</b> — il fait sombre dans la cuisine.</li>
<li><b>Boendet ligger nära centrum.</b> — le logement est situé près du centre.</li>
<li><b>Det finns en balkong och en trädgård.</b> — il y a un balcon et un jardin.</li>
<li><b>Jag trivs verkligen här!</b> — je me sens vraiment bien ici !</li>
</ul>
<p>Pour la localisation : <b>centralt</b> (central), <b>nära</b> (près), <b>långt ifrån</b> (loin de). Exemple : <b>Arbetsplatsen ligger långt ifrån här, så jag måste pendla.</b></p>`
    }
  ],

  exercises: [
    { id: 'm17-1', type: 'qcm',
      prompt: 'Complète : « Jag bor ___ en lägenhet. » (j’habite dans un appartement)',
      options: ['i', 'på', 'vid', 'hos'],
      answer: 0,
      speakText: 'Jag bor i en lägenhet.',
      explain: 'Le verbe « bo » (habiter) se construit avec « i » : bo i en lägenhet, bo i ett hus.' },

    { id: 'm17-2', type: 'qcm',
      prompt: 'Comment dire « moins cher que » ?',
      options: ['billigare än', 'billigare som', 'mer billigt än', 'billigare att'],
      answer: 0,
      speakText: 'Billigare än.',
      explain: 'Comparatif en -are + « än » (que). « Som » sert avec « lika » (lika … som).' },

    { id: 'm17-3', type: 'qcm',
      prompt: 'Quel est le comparatif de « bra » (bien, bon) ?',
      options: ['bättre', 'brare', 'mer bra', 'best'],
      answer: 0,
      speakText: 'Bättre.',
      explain: '« Bra » et « god » sont irréguliers : bra → bättre → bäst. Jamais « brare » !' },

    { id: 'm17-4', type: 'qcm',
      prompt: 'Complète : « Min trädgård är inte lika ___ som din. » (grande)',
      options: ['stor', 'större', 'störst', 'stora'],
      answer: 0,
      speakText: 'Min trädgård är inte lika stor som din.',
      explain: 'Après « lika … som » et « inte lika … som », l’adjectif reste à la forme de base : stor.' },

    { id: 'm17-5', type: 'qcm',
      prompt: 'Comment dire « la maison la plus grande » ?',
      options: ['det största huset', 'den största huset', 'det storaste huset', 'det störste huset'],
      answer: 0,
      speakText: 'Det största huset.',
      explain: '« Hus » est un mot en « ett » → det + adjectif en -a : det största huset.' },

    { id: 'm17-6', type: 'qcm',
      prompt: 'Que signifie « att pendla » ?',
      options: ['faire des allers-retours pour aller au travail', 'déménager', 'louer une chambre', 'vendre sa maison'],
      answer: 0,
      speakText: 'Jag pendlar till jobbet varje dag.',
      explain: 'Pendla = faire le trajet régulièrement entre sa ville et son lieu de travail (navettes).' },

    { id: 'm17-7', type: 'qcm',
      prompt: 'Complète : « Jag har en lägenhet. ___ är ljus och rymlig. » (elle)',
      options: ['Den', 'Det', 'De', 'Det här'],
      answer: 0,
      speakText: 'Den är ljus och rymlig.',
      explain: '« Lägenhet » est un mot en « en » → pronom den. « Hus » est un mot en « ett » → det.' },

    { id: 'm17-8', type: 'qcm',
      prompt: 'Comment dire « il est moins cher de vivre à la campagne qu’en ville » ?',
      options: ['Det är billigare att bo på landet än i stan.', 'Det är billigare bo på landet än i stan.', 'Det är billigare bo på landet som i stan.', 'Det är billigare att bo i stan än på landet.'],
      answer: 0,
      speakText: 'Det är billigare att bo på landet än i stan.',
      explain: 'Structure « Det är … att + infinitif … än … » pour comparer deux actions.' },

    { id: 'm17-9', type: 'match',
      prompt: 'Associe chaque type de logement à sa traduction.',
      pairs: [['ett hus', 'une maison'], ['en lägenhet', 'un appartement'], ['ett radhus', 'une maison en rangée'], ['en villa', 'une villa'], ['ett boende', 'un logement']] },

    { id: 'm17-10', type: 'match',
      prompt: 'Associe chaque pièce à sa traduction.',
      pairs: [['ett sovrum', 'une chambre'], ['ett vardagsrum', 'un salon'], ['ett kök', 'une cuisine'], ['ett badrum', 'une salle de bain'], ['en balkong', 'un balcon'], ['en trädgård', 'un jardin']] },

    { id: 'm17-11', type: 'match',
      prompt: 'Associe chaque adjectif à sa traduction.',
      pairs: [['rymlig', 'spacieux'], ['mörk', 'sombre'], ['ljus', 'lumineux'], ['billig', 'pas cher'], ['dyr', 'cher'], ['central', 'central']] },

    { id: 'm17-12', type: 'match',
      prompt: 'Associe chaque comparatif à sa forme de base.',
      pairs: [['större', 'stor'], ['billigare', 'billig'], ['bättre', 'bra'], ['mer', 'mycket'], ['längre', 'lång'], ['närmare', 'nära']] },

    { id: 'm17-13', type: 'fill',
      prompt: 'Stockholm är mycket ___ än Uppsala. (grand)',
      word: 'större',
      bank: ['större', 'störst', 'storare', 'mer stor'],
      explain: 'Stor → större (comparatif) → störst (superlatif). Attention au double « r » : större.' },

    { id: 'm17-14', type: 'fill',
      prompt: 'Min hyra är ___ än din. (pas cher)',
      word: 'billigare',
      bank: ['billigare', 'billigast', 'billig', 'dyrare'],
      explain: 'Billig + -are = billigare (moins cher). -ast formerait le superlatif : billigast.' },

    { id: 'm17-15', type: 'fill',
      prompt: 'Det är ___ att bo på landet än i stan. (bien, bon)',
      word: 'bättre',
      bank: ['bättre', 'bra', 'braare', 'best'],
      explain: 'Bra → bättre (irrégulier). « Best » est le superlatif : bäst.' },

    { id: 'm17-16', type: 'fill',
      prompt: 'Jag har ___ tid nu än förr. (beaucoup)',
      word: 'mer',
      bank: ['mer', 'mest', 'mycket', 'fler'],
      explain: 'Mycket → mer (comparatif) → mest (superlatif). « Mer » s’utilise aussi pour les noms : mer tid.' },

    { id: 'm17-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Lägenheten är billigare än huset, men den är mörkare.',
      options: ['L’appartement est moins cher que la maison, mais il est plus sombre.', 'La maison est moins chère que l’appartement.', 'L’appartement est plus grand que la maison.', 'Les deux logements sont chers et sombres.'],
      answer: 0,
      explain: 'Billigare än = moins cher que ; mörkare = plus sombre ; men = mais.' },

    { id: 'm17-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Vi bor centralt, så jag kan promenera till jobbet.',
      options: ['Nous habitons au centre, je peux aller au travail à pied.', 'Nous habitons loin, je prends la voiture.', 'Nous habitons à la campagne, je prends la navette.', 'Nous habitons dans une grande maison avec jardin.'],
      answer: 0,
      explain: 'Centralt = au centre ; promenera till jobbet = aller au travail à pied.' },

    { id: 'm17-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Hyran är nio tusen kronor i månaden.',
      options: ['Le loyer est de neuf mille couronnes par mois.', 'Le loyer est de neuf cents couronnes.', 'Je paie neuf mille couronnes de chauffage.', 'L’appartement coûte neuf mille couronnes.'],
      answer: 0,
      explain: 'Hyran = le loyer (forme définie) ; i månaden = par mois.' },

    { id: 'm17-20', type: 'listen',
      prompt: 'Que cherche la personne ?',
      sentence: 'Jag letar efter en lägenhet med balkong och trädgård.',
      options: ['Je cherche un appartement avec un balcon et un jardin.', 'Je cherche une maison sans jardin.', 'Je vends mon appartement avec balcon.', 'Je loue un balcon et un jardin à un ami.'],
      answer: 0,
      explain: 'Leta efter (en) = chercher ; med = avec ; balkong = balcon ; trädgård = jardin.' },

    { id: 'm17-21', type: 'dictee',
      prompt: 'Écoute et écris le comparatif de « stor » (plus grand).',
      text: 'större',
      explain: 'S-T-O-R-R-E : « större » = plus grand. Le double « r » est obligatoire.' },

    { id: 'm17-22', type: 'dictee',
      prompt: 'Écoute et écris le comparatif de « bra » (meilleur).',
      text: 'bättre',
      explain: 'B-T-T-R-E : « bättre » = meilleur. Forme irrégulière de « bra » et « god ».' },

    { id: 'm17-23', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « J’habite dans un appartement avec un balcon. »',
      text: 'Jag bor i en lägenhet med balkong.',
      explain: 'Bo i en lägenhet = habiter dans un appartement ; med = avec ; balkong = balcon.' },

    { id: 'm17-24', type: 'translate',
      fr: 'J’habite dans un appartement avec un balcon.',
      answer: 'Jag bor i en lägenhet med balkong.',
      accept: ['Jag bor i en lägenhet med balkong.'],
      speakText: 'Jag bor i en lägenhet med balkong.',
      explain: 'Bo i + en lägenhet ; med balkong = avec un balcon.' },

    { id: 'm17-25', type: 'translate',
      fr: 'Ma maison est plus grande que la tienne.',
      answer: 'Mitt hus är större än ditt.',
      accept: ['Mitt hus är större än ditt.', 'Mitt hus är större än ditt hus.'],
      speakText: 'Mitt hus är större än ditt.',
      explain: 'Hus est un mot en « ett » → mitt / ditt. Comparatif : större + än.' },

    { id: 'm17-26', type: 'translate',
      fr: 'Le loyer est moins cher qu’en ville.',
      answer: 'Hyran är billigare än i stan.',
      accept: ['Hyran är billigare än i stan.', 'Hyran är billigare än hyran i stan.'],
      speakText: 'Hyran är billigare än i stan.',
      explain: 'Hyran = le loyer ; billigare än = moins cher que ; i stan = en ville.' },

    { id: 'm17-27', type: 'translate',
      fr: 'L’appartement est aussi lumineux que la maison.',
      answer: 'Lägenheten är lika ljus som huset.',
      accept: ['Lägenheten är lika ljus som huset.'],
      speakText: 'Lägenheten är lika ljus som huset.',
      explain: 'Lika + adjectif de base + som : lika ljus som = aussi lumineux que.' },

    { id: 'm17-28', type: 'translate',
      fr: 'C’est meilleur d’habiter près du centre.',
      answer: 'Det är bättre att bo nära centrum.',
      accept: ['Det är bättre att bo nära centrum.'],
      speakText: 'Det är bättre att bo nära centrum.',
      explain: 'Det är … att + infinitif ; bra → bättre ; nära centrum = près du centre.' }
  ]
};
