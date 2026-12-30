/* ============================================================
   Module 15 — Alla, några, ingen & sin  [A2]
   ============================================================ */
window.Module15 = {
  id: '15',
  title: 'Alla, några, ingen & sin',
  intro: 'Parler de quantités : « alla personer » (toutes les personnes), « inga böcker » (pas de livres), « några vänner » (quelques amis), « mycket mat » (beaucoup de nourriture). Et le possessif qui piège tout le monde : « sin/sitt/sina » (propre, renvoie au sujet) contre « hans/hennes » (à un autre).',

  vocab: [
    { sv: 'alla', fr: 'tous, toutes (pluriel)' },
    { sv: 'allt', fr: 'tout (singulier, abstrait)' },
    { sv: 'ingen', fr: 'pas de, aucun (en-word)' },
    { sv: 'inget', fr: 'pas de, aucun (ett-word)' },
    { sv: 'inga', fr: 'pas de, aucun (pluriel)' },
    { sv: 'någon', fr: 'quelque, quelqu’un (en-word)' },
    { sv: 'något', fr: 'quelque chose (ett-word)' },
    { sv: 'några', fr: 'quelques, quelques-uns (pluriel)' },
    { sv: 'många', fr: 'beaucoup de (+ pluriel)' },
    { sv: 'flera', fr: 'plusieurs, davantage' },
    { sv: 'lite', fr: 'peu, un peu (+ non comptable)' },
    { sv: 'mycket', fr: 'beaucoup, beaucoup de (+ non comptable)' },
    { sv: 'en person', fr: 'une personne' },
    { sv: 'ett barn', fr: 'un enfant' },
    { sv: 'en vän', fr: 'un·e ami·e' },
    { sv: 'en bok', fr: 'un livre' },
    { sv: 'ett hus', fr: 'une maison' },
    { sv: 'pengar', fr: 'de l’argent' },
    { sv: 'mat', fr: 'de la nourriture, à manger' },
    { sv: 'en dag', fr: 'un jour' },
    { sv: 'en blomma', fr: 'une fleur' },
    { sv: 'sin', fr: 'son, sa, ses (propre, en-word)' },
    { sv: 'sitt', fr: 'son, sa, ses (propre, ett-word)' },
    { sv: 'sina', fr: 'ses (propre, pluriel)' },
    { sv: 'hans', fr: 'son, à lui (à un autre)' },
    { sv: 'hennes', fr: 'sa, à elle (à une autre)' }
  ],

  grammar: [
    {
      title: '« Alla » (tous) contre « allt » (tout)',
      html: `
<p><b>Alla</b> = tous, toutes — pour les <b>pluriels</b> (personnes, böcker, vänner). <b>Allt</b> = tout — pour le <b>singulier abstrait</b> ou les masses (mat, tid, vatten).</p>
<table class="vocab-table">
  <thead><tr><th>Mot</th><th>Emploi</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>alla</b></td><td>pluriel</td><td><i><b>Alla</b> personer kom.</i> — Toutes les personnes sont venues.</td></tr>
    <tr><td><b>alla</b></td><td>pluriel</td><td><i><b>Alla</b> böcker är bra.</i> — Tous les livres sont bons.</td></tr>
    <tr><td><b>allt</b></td><td>singulier abstrait</td><td><i><b>Allt</b> är bra.</i> — Tout est bien.</td></tr>
    <tr><td><b>allt</b></td><td>singulier abstrait</td><td><i> Hon har ätit <b>allt</b>.</i> — Elle a tout mangé.</td></tr>
  </tbody>
</table>
<p>Avec un nom défini au singulier, on dit <b>allt + nom + -et</b> : <i>allt vattnet</i> (toute l’eau), <i>allt köttet</i> (toute la viande). Et « alla » tout seul = tout le monde : <i>Alla är välkomna!</i> (Tout le monde est invité !)</p>`
    },
    {
      title: '« Ingen / inget / inga » : négation de « pas de »',
      html: `
<p>Pour dire « je n’ai pas de… », « il y a aucun… », on utilise <b>ingen</b>, qui s’accorde avec le genre du nom :</p>
<table class="vocab-table">
  <thead><tr><th>Genre</th><th>Forme</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td>en-word</td><td><b>ingen</b></td><td><i>Jag har <b>ingen</b> bil.</i> — Je n’ai pas de voiture.</td></tr>
    <tr><td>ett-word</td><td><b>inget</b></td><td><i>Jag har <b>inget</b> hus.</i> — Je n’ai pas de maison.</td></tr>
    <tr><td>pluriel</td><td><b>inga</b></td><td><i>Jag har <b>inga</b> böcker.</i> — Je n’ai pas de livres.</td></tr>
  </tbody>
</table>
<p><b>ingen</b> remplace « inte någon » : <i>Jag har ingen bok</i> = <i>Jag har inte någon bok</i>. Et tout seul, « ingen » = « personne » : <i><b>Ingen</b> kom.</i> (Personne n’est venu.)</p>`
    },
    {
      title: '« Någon / något / några » : quelque, quelqu’un',
      html: `
<p><b>Någon/något/några</b> = quelque, quelque chose, quelques. Même accord que « ingen » :</p>
<table class="vocab-table">
  <thead><tr><th>Genre</th><th>Forme</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td>en-word</td><td><b>någon</b></td><td><i>Är det <b>någon</b> som kan svenska?</i> — Quelqu’un qui connaît le suédois ?</td></tr>
    <tr><td>ett-word</td><td><b>något</b></td><td><i>Har du <b>något</b> fråga?</i> — Tu as une question ?</td></tr>
    <tr><td>pluriel</td><td><b>några</b></td><td><i>Har du <b>några</b> böcker?</i> — Tu as des livres ?</td></tr>
  </tbody>
</table>
<p><b>Något</b> tout seul = « quelque chose » : <i>Vi vill ha <b>något</b> att äta.</i> (Nous voulons quelque chose à manger.) Et « några » = « quelques-uns » : <i>Jag har <b>några</b> vänner i Stockholm.</i></p>`
    },
    {
      title: '« Många / flera / mycket / lite » : les quantités',
      html: `
<p>Le choix dépend du nom : <b>comptable</b> (on peut compter) ou <b>non comptable</b> (mat, tid, argent…) :</p>
<table class="vocab-table">
  <thead><tr><th>Quantificateur</th><th>Avec</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>många</b> (beaucoup)</td><td>pluriel comptable</td><td><i><b>Många</b> böcker.</i> — Beaucoup de livres.</td></tr>
    <tr><td><b>flera</b> (plusieurs)</td><td>pluriel comptable</td><td><i><b>Flera</b> gånger.</i> — Plusieurs fois.</td></tr>
    <tr><td><b>mycket</b> (beaucoup)</td><td>singulier non comptable</td><td><i><b>Mycket</b> mat.</i> — Beaucoup de nourriture.</td></tr>
    <tr><td><b>lite</b> (peu)</td><td>singulier non comptable</td><td><i><b>Lite</b> vatten.</i> — Peu d’eau.</td></tr>
  </tbody>
</table>
<p>Avec « pengar » (argent, toujours pluriel) on dit <i>många pengar</i> ; avec « tid » (temps, non comptable) on dit <i>mycket tid</i> ou <i>lite tid</i>. Attention : pour dire « peu de » avec un pluriel comptable, on utilise <b>få</b> : <i>få böcker</i> (peu de livres), <i>få vänner</i> (peu d’amis).</p>`
    },
    {
      title: '« Sin / sitt / sina » : le possessif réfléchi',
      html: `
<p>C’est LE piège du suédois pour les francophones. <b>Sin/sitt/sina</b> = « son/sa/ses <b>propre</b> » : le possessif renvoie au <b>sujet</b> de la phrase. Le choix de la forme dépend du <b>nom possessé</b> (pas du possesseur !)</p>
<table class="vocab-table">
  <thead><tr><th>Nom possessé</th><th>Forme</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td>en-word</td><td><b>sin</b></td><td><i>Hon älskar <b>sin</b> man.</i> — Elle aime son (propre) mari.</td></tr>
    <tr><td>ett-word</td><td><b>sitt</b></td><td><i>Hon gillar <b>sitt</b> hus.</i> — Elle aime sa (propre) maison.</td></tr>
    <tr><td>pluriel</td><td><b>sina</b></td><td><i>Hon tvättar <b>sina</b> händer.</i> — Elle se lave les mains.</td></tr>
  </tbody>
</table>
<p>« Sin » convient à toutes les personnes du sujet : <i>Jag tar <b>min</b> bok</i> mais <i>Han tar <b>sin</b> bok</i> (son propre livre). Le réflexe : demande-toi « est-ce que c’est <b>à lui/sa propre</b> ? » → sin/sitt/sina.</p>`
    },
    {
      title: '« Hans / hennes / deras » contre « sin »',
      html: `
<p><b>Hans</b> (à lui), <b>hennes</b> (à elle), <b>deras</b> (à eux) désignent le possessif d’<b>une autre personne</b> que le sujet. Le contraste classique :</p>
<table class="vocab-table">
  <thead><tr><th>Phrase</th><th>Sens</th></tr></thead>
  <tbody>
    <tr><td><i>Hon älskar <b>sin</b> man.</i></td><td>Elle aime son propre mari.</td></tr>
    <tr><td><i>Hon älskar <b>hans</b> man.</i></td><td>Elle aime le mari d’un autre.</td></tr>
    <tr><td><i>Anna gillar <b>sin</b> katt.</i></td><td>Anna aime son propre chat.</td></tr>
    <tr><td><i>Anna gillar <b>hennes</b> katt.</i></td><td>Anna aime le chat d’une autre.</td></tr>
  </tbody>
</table>
<p>Astuce : si le possesseur = le sujet → <b>sin/sitt/sina</b>. Si le possesseur = quelqu’un d’autre → <b>hans/hennes/deras</b>. Et « deras » (à eux) ne change jamais : <i>De gillar <b>deras</b> hus</i> (la maison d’autres personnes) vs <i>De gillar <b>sitt</b> hus</i> (leur propre maison).</p>`
    }
  ],

  exercises: [
    {
      id: 'm15-1', type: 'qcm',
      prompt: 'Vi har ___ frågor imorgon.',
      options: ['mycket', 'många', 'lite', 'nog'],
      answer: 1,
      speakText: 'Vi har många frågor imorgon.',
      explain: '« Frågor » = pluriel comptable → « många » (beaucoup de).'
    },
    {
      id: 'm15-2', type: 'qcm',
      prompt: 'Hon har ___ hus – hon bor i lägenhet.',
      options: ['ingen', 'inget', 'inga', 'inte'],
      answer: 1,
      speakText: 'Hon har inget hus.',
      explain: '« Hus » = ett-word → « inget » (pas de). « Ingen » serait pour un en-word.'
    },
    {
      id: 'm15-3', type: 'qcm',
      prompt: '___ personer kom till festen.',
      options: ['Allt', 'Alla', 'Ingen', 'Varje'],
      answer: 1,
      speakText: 'Alla personer kom till festen.',
      explain: '« Personer » = pluriel → « alla » (tous). « Allt » serait pour un singulier abstrait.'
    },
    {
      id: 'm15-4', type: 'qcm',
      prompt: 'Jag har köpt ___ godis.',
      options: ['små', 'många', 'lite', 'flera'],
      answer: 2,
      speakText: 'Jag har köpt lite godis.',
      explain: '« Godis » = non comptable → « lite » (peu de). « Små » et « många » exigeraient un pluriel.'
    },
    {
      id: 'm15-5', type: 'qcm',
      prompt: 'Han tvättar ___ händer.',
      options: ['sitt', 'sin', 'hans', 'sina'],
      answer: 3,
      speakText: 'Han tvättar sina händer.',
      explain: '« Händer » = pluriel → « sina » (ses propres mains). Possessif réfléchi : il les lave à LUI-MÊME.'
    },
    {
      id: 'm15-6', type: 'qcm',
      prompt: 'Maria gillar ___ katt. (sa propre)',
      options: ['sitt', 'sina', 'hennes', 'sin'],
      answer: 3,
      speakText: 'Maria gillar sin katt.',
      explain: '« Katt » = en-word → « sin » (son propre). « Hennes » serait le chat d’une autre.'
    },
    {
      id: 'm15-7', type: 'qcm',
      prompt: 'Har du ___ frågor? – Ja, jag har några.',
      options: ['någon', 'något', 'några', 'ingenting'],
      answer: 2,
      speakText: 'Har du några frågor?',
      explain: '« Frågor » = pluriel → « några » (quelques). La réponse « jag har några » confirme.'
    },
    {
      id: 'm15-8', type: 'qcm',
      prompt: 'Vi vill ha ___ att äta.',
      options: ['något', 'någon', 'några', 'ingenting'],
      answer: 0,
      speakText: 'Vi vill ha något att äta.',
      explain: '« Något » tout seul = « quelque chose ». « Någon » = quelqu’un (une personne).'
    },
    {
      id: 'm15-9', type: 'match',
      prompt: 'Associe chaque quantificateur à sa traduction.',
      pairs: [
        ['alla', 'tous, toutes'],
        ['allt', 'tout'],
        ['ingen', 'pas de, aucun (en)'],
        ['någon', 'quelque, quelqu’un'],
        ['många', 'beaucoup (+ pluriel)'],
        ['lite', 'peu (+ non comptable)']
      ]
    },
    {
      id: 'm15-10', type: 'match',
      prompt: 'Associe chaque possessif à sa traduction.',
      pairs: [
        ['sin', 'son, sa, ses (propre, en)'],
        ['sitt', 'son, sa, ses (propre, ett)'],
        ['sina', 'ses (propre, pluriel)'],
        ['hans', 'son, à lui'],
        ['hennes', 'sa, à elle'],
        ['deras', 'leur, à eux']
      ]
    },
    {
      id: 'm15-11', type: 'match',
      prompt: 'Associe chaque nom à sa forme de négation.',
      pairs: [
        ['en bil', 'ingen'],
        ['ett tåg', 'inget'],
        ['bilar', 'inga'],
        ['en fråga', 'ingen'],
        ['ett svar', 'inget'],
        ['frågor', 'inga']
      ]
    },
    {
      id: 'm15-12', type: 'match',
      prompt: 'Associe chaque nom à sa traduction.',
      pairs: [
        ['en person', 'une personne'],
        ['ett barn', 'un enfant'],
        ['en vän', 'un·e ami·e'],
        ['en blomma', 'une fleur'],
        ['pengar', 'de l’argent'],
        ['mat', 'de la nourriture']
      ]
    },
    {
      id: 'm15-13', type: 'fill',
      prompt: 'Jag har ___ (pas de) bil.',
      word: 'ingen',
      bank: ['ingen', 'inget', 'inga', 'inte'],
      explain: '« Bil » = en-word → « ingen » (pas de). « Inget » serait pour un ett-word.'
    },
    {
      id: 'm15-14', type: 'fill',
      prompt: 'Vi har ___ (pas de) barn.',
      word: 'inga',
      bank: ['inga', 'ingen', 'inget', 'några'],
      explain: '« Barn » est le pluriel de « ett barn » (un enfant) → « inga » (pas de).'
    },
    {
      id: 'm15-15', type: 'fill',
      prompt: 'Hon bor med ___ (son propre) man. (man = mari)',
      word: 'sin',
      bank: ['sin', 'sitt', 'sina', 'hennes'],
      explain: 'Le possessif renvoie au sujet « hon » → « sin » (son propre mari). « Hennes man » serait le mari d’une autre femme.'
    },
    {
      id: 'm15-16', type: 'fill',
      prompt: 'De gillar ___ (leur propre) hus.',
      word: 'sitt',
      bank: ['sitt', 'sin', 'sina', 'deras'],
      explain: '« Hus » = ett-word → « sitt » (leur propre maison). « Deras hus » serait la maison d’autres personnes.'
    },
    {
      id: 'm15-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Alla i klassen gillar matematik.',
      options: ['Tous dans la classe aiment les maths.', 'Quelqu’un dans la classe aime les maths.', 'Personne dans la classe n’aime les maths.', 'Plusieurs dans la classe aiment les maths.'],
      answer: 0,
      explain: '« Alla » = tous. « I klassen » = dans la classe.'
    },
    {
      id: 'm15-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag har inga syskon.',
      options: ['Je n’ai pas de frères et sœurs.', 'J’ai quelques frères et sœurs.', 'J’ai beaucoup de frères et sœurs.', 'Je n’ai pas d’enfants.'],
      answer: 0,
      explain: '« Inga syskon » = pas de frères et sœurs (pluriel → inga).'
    },
    {
      id: 'm15-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Hon tvättar sina händer.',
      options: ['Elle se lave les mains.', 'Elle lave les mains de quelqu’un d’autre.', 'Elle sèche ses mains.', 'Elle montre ses mains.'],
      answer: 0,
      explain: '« Sina händer » = ses propres mains (réfléchi : elle les lave à elle-même).'
    },
    {
      id: 'm15-20', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Vi har mycket att göra i dag.',
      options: ['Nous avons beaucoup de travail aujourd’hui.', 'Nous avons peu de travail aujourd’hui.', 'Nous avons beaucoup d’amis aujourd’hui.', 'Nous n’avons rien à faire aujourd’hui.'],
      answer: 0,
      explain: '« Mycket att göra » = beaucoup de chose à faire (beaucoup de travail).'
    },
    {
      id: 'm15-21', type: 'dictee',
      prompt: 'Écoute et écris le mot : « mycket » (6 lettres).',
      text: 'mycket',
      explain: 'M-Y-C-K-E-T : « mycket » (beaucoup). Le « y » se prononce comme un « u » français.'
    },
    {
      id: 'm15-22', type: 'dictee',
      prompt: 'Écoute et écris le mot : « några » (5 lettres).',
      text: 'några',
      explain: 'N-Å-G-R-A : « några » (quelques). Attention au « å ».'
    },
    {
      id: 'm15-23', type: 'dictee',
      prompt: 'Écoute et écris la phrase complète.',
      text: 'Alla är här.',
      explain: '« Alla är här. » (Tout le monde est là.)'
    },
    {
      id: 'm15-24', type: 'translate',
      fr: 'Tous mes amis viennent.',
      answer: 'Alla mina vänner kommer.',
      accept: ['Alla mina vänner kommer.'],
      speakText: 'Alla mina vänner kommer.',
      explain: '« Alla » + pluriel. « Mina vänner » = mes amis (pluriel → mina).'
    },
    {
      id: 'm15-25', type: 'translate',
      fr: 'Je n’ai pas de temps.',
      answer: 'Jag har ingen tid.',
      accept: ['Jag har ingen tid.'],
      speakText: 'Jag har ingen tid.',
      explain: '« Tid » = en-word → « ingen » (pas de). « Tid » est indénombrable mais grammaticalement en-word.'
    },
    {
      id: 'm15-26', type: 'translate',
      fr: 'Elle parle avec son (propre) frère.',
      answer: 'Hon pratar med sin bror.',
      accept: ['Hon pratar med sin bror.'],
      speakText: 'Hon pratar med sin bror.',
      explain: 'Le frère = le sien propre → « sin » (en-word). « Hennes bror » serait le frère d’une autre.'
    },
    {
      id: 'm15-27', type: 'translate',
      fr: 'Il a beaucoup de livres.',
      answer: 'Han har många böcker.',
      accept: ['Han har många böcker.'],
      speakText: 'Han har många böcker.',
      explain: '« Böcker » = pluriel comptable → « många » (beaucoup de).'
    }
  ]
};