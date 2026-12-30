/* ============================================================
   Module 18 — Jobb & arbetsliv  [A2]
   ============================================================ */
window.Module18 = {
  id: '18',
  title: 'Jobb & arbetsliv',
  intro: 'Parler de son travail, de son métier et de son employeur : « jag jobbar som kock » (je travaille comme cuisinier), « jag är sjukskriven » (je suis en arrêt maladie), «mitt personnummer är … » (mon numéro personnel est…). Le vocabulaire du travail, le personnummer et les questions d’embauche.',

  vocab: [
    { sv: 'ett jobb', fr: 'un travail, un emploi' },
    { sv: 'ett arbete', fr: 'le travail (en général)' },
    { sv: 'en arbetsplats', fr: 'un lieu de travail' },
    { sv: 'en kollega', fr: 'un ou une collègue' },
    { sv: 'en chef', fr: 'un chef, une cheffe' },
    { sv: 'en lön', fr: 'un salaire' },
    { sv: 'en timlön', fr: 'une heure de salaire (taux horaire)' },
    { sv: 'en semester', fr: 'des congés, des vacances' },
    { sv: 'sjuk', fr: 'malade' },
    { sv: 'sjukskriven', fr: 'en arrêt maladie' },
    { sv: 'en intervju', fr: 'un entretien (embauche)' },
    { sv: 'en anställning', fr: 'un emploi, un recrutement' },
    { sv: 'arbetslös', fr: 'au chômage, sans travail' },
    { sv: 'deltid', fr: 'à temps partiel' },
    { sv: 'heltid', fr: 'à temps plein' },
    { sv: 'ett personnummer', fr: 'un numéro personnel' },
    { sv: 'ett födelsedatum', fr: 'une date de naissance' },
    { sv: 'jobba', fr: 'travailler' },
    { sv: 'arbeta', fr: 'travailler (plus formel)' },
    { sv: 'söka', fr: 'chercher, postuler' },
    { sv: 'anställa', fr: 'embaucher' },
    { sv: 'fråga', fr: 'demander, poser une question' },
    { sv: 'svara', fr: 'répondre' },
    { sv: 'ett företag', fr: 'une entreprise' },
    { sv: 'en anställd', fr: 'un employé, une employée' }
  ],

  grammar: [
    {
      title: 'Les métiers sans article',
      html: `
<p>Après <b>att vara</b> (être) et <b>att jobba som</b> (travailler comme), le métier se met <b>sans article</b> — comme en français « je suis cuisinier » :</p>
<ul>
<li><b>Jag är kock.</b> — je suis cuisinier. (pas « en kock »)</li>
<li><b>Hon är sjuksköterska.</b> — elle est infirmière.</li>
<li><b>Vi jobbar som lärare.</b> — nous travaillons comme enseignants.</li>
<li><b>Han är elektriker i Stockholm.</b> — il est électricien à Stockholm.</li>
</ul>
<p>Quand un <b>adjectif</b> accompagne le métier, l’article réapparaît :</p>
<ul>
<li><b>Hon är en duktig sjuksköterska.</b> — elle est une infirmière compétente.</li>
<li><b>Han är en kock med erfarenhet.</b> — c’est un cuisinier avec de l’expérience.</li>
</ul>
<p>Des métiers utiles avec leur article :</p>
<table class="vocab-table">
  <thead><tr><th>Métier</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>en kock</td><td>un cuisinier</td></tr>
    <tr><td>en sjuksköterska</td><td>un(e) infirmier(ère)</td></tr>
    <tr><td>en lärare</td><td>un enseignant</td></tr>
    <tr><td>en ingenjör</td><td>un ingénieur</td></tr>
    <tr><td>en elektriker</td><td>un électricien</td></tr>
    <tr><td>en programmerare</td><td>un programmeur</td></tr>
  </tbody>
</table>`
    },
    {
      title: 'Le personnummer',
      html: `
<p>Le <b>personnummer</b> est le numéro d’identification unique en Suède : il sert pour la banque, la santé, le téléphone, l’école. Il contient ta <b>date de naissance</b> (six chiffres : YYMMDD ou YYYYMMDD) plus quatre chiffres, séparés par un trait :</p>
<table class="vocab-table">
  <thead><tr><th>Personnummer</th><th>Comment le dire</th></tr></thead>
  <tbody>
    <tr><td>920312-2385</td><td>« nio, två, noll, tre, en, två, <b>streck</b>, två, tre, åtta, fem » (chiffre par chiffre)</td></tr>
    <tr><td>920312-2385</td><td>« nio, två, noll, tre, en, två, streck, <b>tjugotvå, åttafem</b> » (les quatre derniers par paires)</td></tr>
    <tr><td>011016-0101</td><td>« noll, ett, ett, noll, ett, sex, streck, noll, ett, noll, ett » (né le 16 octobre 2001)</td></tr>
  </tbody>
</table>
<p>Le trait se dit <b>streck</b> (ou « bindestreck »). Les deux façons de lire sont correctes : les Suédois utilisent souvent le chiffre par chiffre pour la date et les paires pour la fin.</p>
<p>Pour demander : <b>Vad har du för personnummer?</b> (quel est ton numéro personnel ?). Pour la date de naissance : <b>När är du född?</b> (quand es-tu né ?) — <b>Jag är född den trettonde mars.</b> (je suis né le 13 mars)</p>`
    },
    {
      title: 'Rappel : l’accord des adjectifs (tableau récapitulatif)',
      html: `
<p>Voici le tableau complet avec « ny » (nouveau) et « duktig » (compétent). Retiens trois formes seulement : <b>base</b>, <b>-t</b>, <b>-a</b>.</p>
<table class="vocab-table">
  <thead><tr><th>Forme</th><th>Mot en « en » (en lärare)</th><th>Mot en « ett » (ett jobb)</th><th>Pluriel (jobb)</th></tr></thead>
  <tbody>
    <tr><td>indéfini</td><td>en <b>ny</b> lärare</td><td>ett <b>nytt</b> jobb</td><td><b>nya</b> jobb</td></tr>
    <tr><td>défini</td><td>den <b>nya</b> läraren</td><td>det <b>nya</b> jobbet</td><td>de <b>nya</b> jobben</td></tr>
    <tr><td>indéfini</td><td>en <b>duktig</b> kock</td><td>ett <b>duktigt</b> arbete</td><td><b>duktiga</b> kollegor</td></tr>
    <tr><td>défini</td><td>den <b>duktiga</b> kocken</td><td>det <b>duktiga</b> arbetet</td><td>de <b>duktiga</b> kollegorna</td></tr>
  </tbody>
</table>
<p>Règles : après <b>en</b> → forme de base (<b>ny</b>, <b>duktig</b>) ; après <b>ett</b> → <b>-t</b> (<b>nytt</b>, <b>duktigt</b>) ; au défini et au pluriel → <b>-a</b> (<b>nya</b>, <b>duktiga</b>). Les possessifs suivent la même logique : <b>min</b> (en), <b>mitt</b> (ett), <b>mina</b> (pluriel) : <b>min kollega, mitt jobb, mina kollegor</b>.</p>`
    },
    {
      title: 'Les horaires de travail',
      html: `
<p>Pour donner tes horaires, utilise <b>från … till …</b> (de … à …) :</p>
<ul>
<li><b>Jag jobbar från nio till fem.</b> — je travaille de neuf heures à dix-sept heures.</li>
<li><b>Vi har öppet från elva till åtta.</b> — nous sommes ouverts de onze heures à vingt heures.</li>
<li><b>Jag jobbar två dagar i veckan.</b> — je travaille deux jours par semaine.</li>
<li><b>På fredag jobbar jag natt.</b> — vendredi, je travaille de nuit.</li>
</ul>
<p>Pour parler de ton état et de ton congé :</p>
<ul>
<li><b>Jag är sjuk i dag.</b> — je suis malade aujourd’hui.</li>
<li><b>Han är sjukskriven i två veckor.</b> — il est en arrêt maladie depuis deux semaines.</li>
<li><b>Jag har semester i juli.</b> — je suis en congé en juillet.</li>
<li><b>Jag är arbetslös just nu.</b> — je suis au chômage en ce moment.</li>
</ul>
<p>Questions utiles : <b>När jobbar du?</b> (quand travailles-tu ?), <b>Hur många timmar jobbar du?</b> (combien d’heures par semaine ?), <b>Har du heltid eller deltid?</b></p>`
    },
    {
      title: 'Les modaux au travail',
      html: `
<p>Les modaux se conjuguent (une seule forme) et le verbe principal reste un <b>infinitif en fin de phrase</b> :</p>
<table class="vocab-table">
  <thead><tr><th>Modal</th><th>Sens</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>ska</b></td><td>aller + infinitif</td><td>Jag <b>ska</b> jobba imorgon. (je travaillerai demain)</td></tr>
    <tr><td><b>måste</b></td><td>devoir (obligation)</td><td>Jag <b>måste</b> arbeta övertid. (je dois faire des heures supp)</td></tr>
    <tr><td><b>kan</b></td><td>pouvoir</td><td>Jag <b>kan</b> inte jobba på söndag. (je ne peux pas)</td></tr>
    <tr><td><b>vill</b></td><td>vouloir</td><td>Jag <b>vill</b> jobba deltid. (je veux un temps partiel)</td></tr>
  </tbody>
</table>
<p>Négation : « inte » après le modal — jag kan <b>inte</b>, jag måste <b>inte</b>. Et pour la question : <b>När kan du börja?</b> (quand peux-tu commencer ?) — <b>Jag kan börja den första augusti.</b></p>`
    },
    {
      title: 'Poser des questions sur le travail',
      html: `
<p>Les questions essentielles pour parler boulot :</p>
<ul>
<li><b>Vad jobbar du med?</b> — dans quoi travailles-tu ? (la réponse utilise « som » : jag jobbar som kock)</li>
<li><b>Var jobbar du?</b> — où travailles-tu ? (var = où)</li>
<li><b>Hur många anställda är det?</b> — combien d’employés y a-t-il ?</li>
<li><b>Vilken är din arbetsplats?</b> — quel est ton lieu de travail ?</li>
<li><b>Har du heltid eller deltid?</b> — as-tu un temps plein ou un temps partiel ?</li>
</ul>
<p>Mini-dialogue d’embauche (à reproduire) :</p>
<ul>
<li>— <b>God dag, hur kan jag hjälpa dig?</b> — bonjour, comment puis-je vous aider ?</li>
<li>— <b>Jag heter Sara Lind och jag vill söka jobbet som kock.</b></li>
<li>— <b>Vad har du för erfarenhet?</b> — quelle est votre expérience ?</li>
<li>— <b>Jag har jobbat på en restaurang i tre år.</b></li>
<li>— <b>Bra. Jag ringer upp dig på fredag klockan nio.</b></li>
<li>— <b>Tack så mycket! Vi hörs.</b> — merci ! à bientôt.</li>
</ul>`
    }
  ],

  exercises: [
    { id: 'm18-1', type: 'qcm',
      prompt: 'Complète : « Jag är ___ kock. » (je suis cuisinier)',
      options: ['en', 'ett', 'den', '(pas d’article)'],
      answer: 3,
      speakText: 'Jag är kock.',
      explain: 'Le métier se met sans article après « jag är » : Jag är kock, hon är sjuksköterska.' },

    { id: 'm18-2', type: 'qcm',
      prompt: 'Complète : « Jag jobbar ___ lärare. » (je travaille comme enseignant)',
      options: ['som', 'med', 'på', 'av'],
      answer: 0,
      speakText: 'Jag jobbar som lärare.',
      explain: 'Jobba som + métier : jobba som lärare (travailler comme enseignant).' },

    { id: 'm18-3', type: 'qcm',
      prompt: 'Quel mot signifie « en arrêt maladie » ?',
      options: ['sjuk', 'sjukskriven', 'semester', 'arbetslös'],
      answer: 1,
      explain: 'Sjukskriven = en arrêt maladie (sjuk = malade, semester = congés, arbetslös = au chômage).' },

    { id: 'm18-4', type: 'qcm',
      prompt: 'Complète : « Jag vill jobba ___ — jag vill bara arbeta tjugo timmar i veckan. »',
      options: ['heltid', 'helg', 'deltid', 'semester'],
      answer: 2,
      speakText: 'Jag vill jobba deltid.',
      explain: 'Tjugo timmar i veckan = temps partiel → deltid. Heltid = temps plein (environ quarante heures par semaine).' },

    { id: 'm18-5', type: 'qcm',
      prompt: 'Complète : « Jag jobbar ___ nio ___ fem. » (de neuf heures à dix-sept heures)',
      options: ['från … till', 'ifrån … med', 'av … till', 'på … vid'],
      answer: 0,
      speakText: 'Jag jobbar från nio till fem.',
      explain: 'Från … till … = de … à … : från nio till fem.' },

    { id: 'm18-6', type: 'qcm',
      prompt: 'Quelle question veut dire « dans quoi travailles-tu ? » ?',
      options: ['Var jobbar du?', 'När jobbar du?', 'Vad jobbar du med?', 'Hur jobbar du?'],
      answer: 2,
      speakText: 'Vad jobbar du med?',
      explain: 'Vad jobbar du med? = dans quoi travailles-tu ? (Var = où, När = quand, Hur = comment).' },

    { id: 'm18-7', type: 'qcm',
      prompt: 'Complète : « Jag måste ___ övertid i dag. » (je dois faire des heures supplémentaires)',
      options: ['jobbar', 'att jobba', 'jobba', 'jobbat'],
      answer: 2,
      speakText: 'Jag måste jobba övertid.',
      explain: 'Après un modal (måste, kan, ska, vill), le verbe reste à l’infinitif : måste jobba.' },

    { id: 'm18-8', type: 'qcm',
      prompt: 'Comment dit-on le signe « - » dans un personnummer ?',
      options: ['punkt', 'streck', 'slash', 'komma'],
      answer: 1,
      speakText: 'streck',
      explain: 'Le trait se dit « streck » : 920312-2385 se lit « nio, två, noll, tre, en, två, streck … ».' },

    { id: 'm18-9', type: 'match',
      prompt: 'Associe les mots du vocabulaire du travail.',
      pairs: [
        ['ett jobb', 'un travail, un emploi'],
        ['en kollega', 'un(e) collègue'],
        ['en chef', 'un chef'],
        ['en lön', 'un salaire'],
        ['en semester', 'des congés'],
        ['en intervju', 'un entretien (embauche)']
      ] },

    { id: 'm18-10', type: 'match',
      prompt: 'Associe les verbes.',
      pairs: [
        ['jobba', 'travailler'],
        ['söka', 'chercher, postuler'],
        ['anställa', 'embaucher'],
        ['fråga', 'demander'],
        ['svara', 'répondre'],
        ['sluta', 'finir, arrêter (un travail)']
      ] },

    { id: 'm18-11', type: 'match',
      prompt: 'Associe les nombres (utiles pour le personnummer !).',
      pairs: [
        ['nio', '9'],
        ['tretton', '13'],
        ['tjugo', '20'],
        ['trettio', '30'],
        ['femtio', '50'],
        ['sextio', '60']
      ] },

    { id: 'm18-12', type: 'match',
      prompt: 'Associe les questions et réponses typiques du travail.',
      pairs: [
        ['Var jobbar du?', 'Où travailles-tu ?'],
        ['Har du heltid eller deltid?', 'As-tu un temps plein ou un temps partiel ?'],
        ['Hur många anställda är det?', 'Combien d’employés y a-t-il ?'],
        ['När kan du börja?', 'Quand peux-tu commencer ?'],
        ['Vad har du för erfarenhet?', 'Quelle est votre expérience ?'],
        ['Vilken är din arbetsplats?', 'Quel est ton lieu de travail ?']
      ] },

    { id: 'm18-13', type: 'fill',
      prompt: 'Complète : « Jag är ___. Jag lagar mat på en restaurang. » (cuisinier)',
      word: 'kock',
      bank: ['kock', 'kök', 'kocka', 'kokbok'],
      explain: 'En kock = un cuisinier. Kök = cuisine, kocka = cuire, kokbok = livre de cuisine.' },

    { id: 'm18-14', type: 'fill',
      prompt: 'Complète : « Hon kan inte jobba, hon är ___. » (en arrêt maladie)',
      word: 'sjukskriven',
      bank: ['sjukskriven', 'semester', 'arbetslös', 'ledig'],
      explain: 'Sjukskriven = en arrêt maladie (literally: « prescrit comme malade »). Arbetslös = au chômage.' },

    { id: 'm18-15', type: 'fill',
      prompt: 'Complète : « Jag vill ha ett jobb med ___, bara tjugo timmar i veckan. » (temps partiel)',
      word: 'deltid',
      bank: ['deltid', 'heltid', 'helg', 'semester'],
      explain: 'Deltid = temps partiel (del = part). Heltid = temps plein (hel = entire).' },

    { id: 'm18-16', type: 'fill',
      prompt: 'Complète : « Företaget har trehundra ___. » (employés)',
      word: 'anställda',
      bank: ['anställda', 'anställa', 'anställning', 'anställde'],
      explain: 'En anställd (pluriel: anställda) = un employé. Anställa = embaucher, en anställning = un emploi.' },

    { id: 'm18-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag jobbar som sjuksköterska på sjukhuset.',
      options: ['Je travaille comme infirmière à l’hôpital.', 'Je travaille comme médecin dans un cabinet.', 'Je suis infirmière mais je cherche un autre travail.', 'J’étudie pour devenir infirmière.'],
      answer: 0,
      explain: 'Sjuksköterska = infirmier(ère) ; sjukhuset = l’hôpital (forme définie).' },

    { id: 'm18-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag är född år nittioett och bor numera i Malmö.',
      options: ['Je suis né(e) en 1991 et j’habite maintenant à Malmö.', 'Je suis né(e) en 1910 et j’habite à Stockholm.', 'Je travaille à Malmö depuis 1991.', 'J’habite à Malmö et je cherche du travail.'],
      answer: 0,
      explain: 'Född = né(e) ; år nittioett = l’année 1991 ; numera = maintenant.' },

    { id: 'm18-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag har intervju på fredag klockan tio.',
      options: ['J’ai un entretien vendredi à dix heures.', 'J’ai un entretien lundi à dix heures.', 'Je travaille vendredi à dix heures.', 'J’appelle le chef vendredi à dix heures.'],
      answer: 0,
      explain: 'En intervju = un entretien ; på fredag = vendredi ; klockan tio = à dix heures.' },

    { id: 'm18-20', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag ska börja jobba där från och med nästa månad.',
      options: ['Je commencerai à travailler là-bas à partir du mois prochain.', 'Je travaille là-bas depuis le mois prochain.', 'J’ai fini de travailler là-bas le mois dernier.', 'Je vais chercher du travail dans le mois prochain.'],
      answer: 0,
      explain: 'Ska + infinitif = futur ; från och med = à partir de ; nästa månad = le mois prochain.' },

    { id: 'm18-21', type: 'dictee',
      prompt: 'Écoute et écris le nombre : 22.',
      text: 'tjugotvå',
      explain: 'TJUGO-TVÅ : « tjugo » (20) + « två » (2) = tjugotvå. Les nombres de 21 à 29 se collent en un seul mot.' },

    { id: 'm18-22', type: 'dictee',
      prompt: 'Écoute et écris le nombre : 37.',
      text: 'trettiosju',
      explain: 'TRETTIO-SJU : « trettio » (30) + « sju » (7) = trettiosju. Même règle : un seul mot.' },

    { id: 'm18-23', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Je travaille de neuf à dix-sept heures. »',
      text: 'Jag jobbar från nio till fem.',
      explain: 'FRÅN NIO TILL FEM : « från … till … » = de … à …. Les Suédois disent souvent « fem » plutôt que « sjutton » à l’heure du travail.' },

    { id: 'm18-24', type: 'translate',
      fr: 'Je suis cuisinier.',
      answer: 'Jag är kock.',
      accept: ['Jag är kock.'],
      speakText: 'Jag är kock.',
      explain: 'Pas d’article devant le métier : jag är kock (comme en français « je suis cuisinier »).' },

    { id: 'm18-25', type: 'translate',
      fr: 'Où travailles-tu ?',
      answer: 'Var jobbar du?',
      accept: ['Var jobbar du?', 'Var arbetar du?'],
      speakText: 'Var jobbar du?',
      explain: 'Var = où. Le verbe est en deuxième position : Var + jobbar + du.' },

    { id: 'm18-26', type: 'translate',
      fr: 'Elle est en arrêt maladie depuis deux semaines.',
      answer: 'Hon är sjukskriven i två veckor.',
      accept: ['Hon är sjukskriven i två veckor.'],
      speakText: 'Hon är sjukskriven i två veckor.',
      explain: 'Sjukskriven = en arrêt maladie ; « i två veckor » = depuis deux semaines.' },

    { id: 'm18-27', type: 'translate',
      fr: 'Je veux un emploi à temps partiel.',
      answer: 'Jag vill ha ett deltidsjobb.',
      accept: ['Jag vill ha ett deltidsjobb.', 'Jag vill jobba deltid.', 'Jag vill ha ett jobb på deltid.'],
      speakText: 'Jag vill ha ett deltidsjobb.',
      explain: 'Deltidsjobb = un emploi à temps partiel (mot composé : deltid + jobb). Vill + infinitif.' },

    { id: 'm18-28', type: 'translate',
      fr: 'Combien d’employés y a-t-il dans ton entreprise ?',
      answer: 'Hur många anställda är det på ditt företag?',
      accept: ['Hur många anställda är det på ditt företag?', 'Hur många anställda är det?'],
      speakText: 'Hur många anställda är det på ditt företag?',
      explain: 'Hur många = combien ; anställda = employés ; företag = entreprise (ett ord → ditt företag).' }
  ]
};
