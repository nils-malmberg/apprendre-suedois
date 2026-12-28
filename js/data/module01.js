/* ============================================================
   Module 1 — Les bases : salutations, pronoms, nombres
   ============================================================ */
window.Module01 = {
  id: '1',
  title: 'Les bases',
  intro: 'Saluer, se présenter, compter. Ce sont les briques de toutes tes premières conversations en suédois.',

  vocab: [
    { sv: 'god morgon', fr: 'bonjour (le matin)' },
    { sv: 'god dag', fr: 'bonjour (la journée)' },
    { sv: 'god kväll', fr: 'bonsoir' },
    { sv: 'god natt', fr: 'bonne nuit' },
    { sv: 'tack så mycket', fr: 'merci beaucoup' },
    { sv: 'välkommen', fr: 'bienvenue' },
    { sv: 'förlåt', fr: 'pardon / excusez-moi' },
    { sv: 'ursäkta', fr: 'excusez-moi (pour passer)' },
    { sv: 'hur mår du?', fr: 'comment vas-tu ?' },
    { sv: 'jag mår bra', fr: 'je vais bien' },
    { sv: 'hej då', fr: 'au revoir' },
    { sv: 'vi ses', fr: 'à bientôt' },
    { sv: 'namn', fr: 'un nom' },
    { sv: 'fransk', fr: 'français' },
    { sv: 'franska', fr: 'le français (la langue)' },
    { sv: 'land', fr: 'un pays' },
    { sv: 'stora', fr: 'grand' },
    { sv: 'lilla', fr: 'petit' },
    { sv: 'en', fr: 'un / une (commun)' },
    { sv: 'ett', fr: 'un / une (neutre)' },
    { sv: 'ett år', fr: 'un an' },
    { sv: 'noll', fr: 'zéro' },
    { sv: 'en (1)', fr: 'un / une' },
    { sv: 'två', fr: 'deux' },
    { sv: 'tre', fr: 'trois' },
    { sv: 'fyra', fr: 'quatre' },
    { sv: 'fem', fr: 'cinq' },
    { sv: 'sex', fr: 'six' },
    { sv: 'sju', fr: 'sept' },
    { sv: 'åtta', fr: 'huit' },
    { sv: 'nio', fr: 'neuf' },
    { sv: 'tio', fr: 'dix' }
  ],

  grammar: [
    {
      title: 'Se présenter',
      html: `
<p>La structure de base : <b>Jag heter + prénom</b> (« je m’appelle »).</p>
<ul>
  <li><i>Jag heter Marie.</i> — Je m’appelle Marie.</li>
  <li><i>Vad heter du?</i> — Comment t’appelles-tu ?</li>
  <li><i>Jag kommer från Frankrike.</i> — Je viens de France.</li>
  <li><i>Jag bor i Paris.</i> — J’habite à Paris.</li>
</ul>
<p><b>Heter</b> (s’appeler) est un des verbes les plus utiles : il se conjugue <b>sans terminaison</b> au présent, comme tous les verbes suédois (on y revient au module 3).</p>`
    },
    {
      title: 'Les pronoms personnels',
      html: `
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>jag</b></td><td>je</td><td>Jag heter Marie.</td></tr>
    <tr><td><b>du</b></td><td>tu</td><td>Du heter Henrik.</td></tr>
    <tr><td><b>han</b></td><td>il</td><td>Han är fransk.</td></tr>
    <tr><td><b>hon</b></td><td>elle</td><td>Hon är svensk.</td></tr>
    <tr><td><b>vi</b></td><td>nous</td><td>Vi är vänner.</td></tr>
    <tr><td><b>ni</b></td><td>vous (pluriel)</td><td>Ni är från Paris.</td></tr>
    <tr><td><b>de</b></td><td>ils / elles</td><td>De bor i Stockholm.</td></tr>
  </tbody>
</table>
<p>Particularité : <b>« vous » de politesse n’existe pas vraiment</b> — on dit <i>du</i> à tout le monde (famille, amis, collègues, inconnus). La forme <i>ni</i> sert uniquement pour le pluriel.</p>`
    },
    {
      title: 'Compter de 0 à 100',
      html: `
<p>De 0 à 10 : <i>noll, en, två, tre, fyra, fem, sex, sju, åtta, nio, tio</i>.</p>
<p>De 11 à 19, la plupart ajoutent le mot « -ton » (un) au chiffre, avec quelques formes irrégulières :</p>
<ul>
  <li>11 <i>elva</i>, 12 <i>tolv</i>, 13 <i>trettio</i>, 14 <i>fjorton</i>, 15 <i>femton</i>, 16 <i>sextio</i>, 17 <i>sjutton</i>, 18 <i>arton</i>, 19 <i>nitton</i>.</li>
</ul>
<p>Les dizaines : 20 <i>tvåttio</i>, 30 <i>trettio</i>, 40 <i>fyrtio</i>, 50 <i>femtio</i>, 60 <i>sextio</i>, 70 <i>sjutio</i>, 80 <i>åttio</i>, 90 <i>nittio</i>, 100 <i>etthundra</i>.</p>
<p>Les nombres composés se lisent <b>de la gauche vers la droite</b> : 34 = <i>trettiofyra</i> (« trente-quatre »), 102 = <i>etthundra två</i>.</p>`
    },
    {
      title: 'Questions de base',
      html: `
<p>Le suédois forme les questions de deux façons :</p>
<ul>
  <li><b>mot interrogatif</b> en tête : <i>Vad heter du? Hur mår du? Var bor du?</i></li>
  <li><b>verbe en tête</b> (sans mot interrogatif) : <i>Är du fransk?</i> (Es-tu français ?) → le verbe <i>är</i> passe avant le sujet.</li>
</ul>
<p>Réponses courtes : <i>Ja, jag är det.</i> / <i>Nej, jag är inte det.</i> (Oui, je le suis. / Non, je ne le suis pas.)</p>`
    }
  ],

  exercises: [
    {
      id: 'm1-1', type: 'qcm',
      prompt: 'Comment dit-on « bonjour » le matin ?',
      options: ['god natt', 'god morgon', 'god kväll', 'hej då'],
      answer: 1,
      speakText: 'god morgon',
      explain: '« God morgon » = bonjour (le matin). « God kväll » = bonsoir, « god natt » = bonne nuit.'
    },
    {
      id: 'm1-2', type: 'qcm',
      prompt: '« Hur mår du? » veut dire…',
      options: ['Comment t’appelles-tu ?', 'Où habites-tu ?', 'Comment vas-tu ?', 'À bientôt ?'],
      answer: 2,
      speakText: 'Hur mår du?',
      explain: '« Må bra » = aller bien. « Hur mår du? » = comment vas-tu ?'
    },
    {
      id: 'm1-3', type: 'qcm',
      prompt: '« Jag mår bra. » veut dire…',
      options: ['je vais bien', 'je suis bien', 'je suis grande', 'je suis ici'],
      answer: 0,
      speakText: 'Jag mår bra.',
      explain: 'La réponse classique à « hur mår du? » est « jag mår bra » (+ « tack »).'
    },
    {
      id: 'm1-4', type: 'match',
      prompt: 'Associe chaque pronom à sa traduction.',
      pairs: [['jag', 'je'], ['du', 'tu'], ['han', 'il'], ['hon', 'elle'], ['vi', 'nous'], ['de', 'ils / elles']]
    },
    {
      id: 'm1-5', type: 'match',
      prompt: 'Associe chaque chiffre à son écriture.',
      pairs: [['noll', '0'], ['två', '2'], ['sju', '7'], ['åtta', '8'], ['tio', '10']]
    },
    {
      id: 'm1-6', type: 'qcm', speakText: 'fem',
      prompt: 'Quel chiffre entends-tu ?',
      options: ['4', '5', '6', '15'],
      answer: 1,
      explain: '« Fem » = 5. Ne pas confondre avec « femtio » (50).'
    },
    {
      id: 'm1-7', type: 'qcm', speakText: 'tvåttio',
      prompt: 'Quel nombre entends-tu ?',
      options: ['12', '20', '22', '102'],
      answer: 1,
      explain: '« Tvåttio » = 20 (« deux-dix »).'
    },
    {
      id: 'm1-8', type: 'qcm',
      prompt: 'Comment écrit-on « 34 » en suédois ?',
      options: ['fyrtiotre', 'trettiofyra', 'fyra-tre', 'trettio fyr'],
      answer: 1,
      explain: 'Dizaine + unité, écrit en un seul mot : « trettio » (30) + « fyra » (4) = trettiofyra.'
    },
    {
      id: 'm1-9', type: 'fill',
      prompt: 'Jag heter ___. (Marie)',
      word: 'Marie',
      bank: ['Marie', 'namn', 'land', 'fransk'],
      explain: '« Jag heter Marie » = je m’appelle Marie.'
    },
    {
      id: 'm1-10', type: 'fill',
      prompt: 'Vad heter ___.? (tu)',
      word: 'du',
      bank: ['du', 'jag', 'vi', 'hon'],
      explain: '« Vad heter du? » = comment t’appelles-tu ?'
    },
    {
      id: 'm1-11', type: 'fill',
      prompt: 'Jag kommer från ___. (la France)',
      word: 'Frankrike',
      bank: ['Frankrike', 'Sverige', 'namn', 'ett år'],
      explain: '« Frankrike » = la France (le pays), « franska » = le français (la langue).'
    },
    {
      id: 'm1-12', type: 'qcm',
      prompt: 'En Suède, pour dire « vous » (politesse), on utilise…',
      options: ['ni', 'du', 'hon', 'de'],
      answer: 1,
      explain: 'On tutoie tout le monde : « du ». « Ni » = vous pluriel.'
    },
    {
      id: 'm1-13', type: 'qcm',
      prompt: '« Är du fransk? » — quelle est la bonne réponse NÉGATIVE ?',
      options: ['Ja, jag är det.', 'Nej, jag är inte det.', 'Nej, jag är det.', 'Ja, jag inte är det.'],
      answer: 1,
      speakText: 'Är du fransk?',
      explain: 'Négation : le « inte » se place APRÈS le verbe : « jag är INTE det ».'
    },
    {
      id: 'm1-14', type: 'listen',
      prompt: 'Que demande la personne ?',
      sentence: 'Var bor du?',
      options: ['Où habites-tu ?', 'Où vas-tu ?', 'Comment vas-tu ?', 'Qui es-tu ?'],
      answer: 0,
      explain: '« Var bor du? » = où habites-tu ? (var = où, bor = habiter).'
    },
    {
      id: 'm1-15', type: 'listen',
      prompt: 'Quel chiffre entends-tu ?',
      sentence: 'femton',
      options: ['5', '15', '50', '51'],
      answer: 1,
      explain: '« Femton » = 15.'
    },
    {
      id: 'm1-16', type: 'dictee',
      prompt: 'Écoute et écris le mot (4 lettres).',
      text: 'namn',
      explain: 'N-A-M-N : « nam » (un nom).'
    },
    {
      id: 'm1-17', type: 'dictee',
      prompt: 'Écoute et écris le mot (6 lettres).',
      text: 'fransk',
      explain: 'F-R-A-N-S-K : « fran-shk » (français). Le SK se prononce « sh » + k.'
    },
    {
      id: 'm1-18', type: 'translate',
      fr: 'Je m’appelle Louis.',
      answer: 'Jag heter Louis.',
      accept: ['Jag heter Louis.'],
      speakText: 'Jag heter Louis.',
      explain: '« Jag heter » + prénom.'
    },
    {
      id: 'm1-19', type: 'translate',
      fr: 'Comment t’appelles-tu ?',
      answer: 'Vad heter du?',
      accept: ['Vad heter du?'],
      speakText: 'Vad heter du?',
      explain: '« Vad heter du? » — le verbe « heter » reste entre « vad » et « du ».'
    },
    {
      id: 'm1-20', type: 'translate',
      fr: 'Je vais bien, merci !',
      answer: 'Jag mår bra, tack.',
      accept: ['Jag mår bra, tack.', 'Jag mår bra, tack så mycket.'],
      speakText: 'Jag mår bra, tack.',
      explain: '« Må bra » = aller bien.'
    }
  ]
};
