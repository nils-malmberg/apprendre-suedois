/* ============================================================
   Module 16 — Skolan & studierna  [A2]
   ============================================================ */
window.Module16 = {
  id: '16',
  title: 'Skolan & studierna',
  intro: 'Parler de l’école, des matières et des examens : « jag pluggar matte » (je révise les maths), « jag har prov imorgon » (j’ai un contrôle demain), « jag tycker att kemi är svårt » (je trouve que la chimie est difficile). Le vocabulaire de l’école, les matières, l’emploi du temps et les opinions.',

  vocab: [
    { sv: 'en skola', fr: 'une école' },
    { sv: 'en klass', fr: 'une classe (un groupe d’élèves)' },
    { sv: 'en klasskamrat', fr: 'un camarade de classe' },
    { sv: 'en lärare', fr: 'un enseignant, une enseignante' },
    { sv: 'en elev', fr: 'un élève' },
    { sv: 'en student', fr: 'un étudiant, une étudiante' },
    { sv: 'en lektion', fr: 'une leçon, un cours' },
    { sv: 'en rast', fr: 'une récréation' },
    { sv: 'matte', fr: 'les maths' },
    { sv: 'svenska', fr: 'le suédois (la langue)' },
    { sv: 'engelska', fr: 'l’anglais (la langue)' },
    { sv: 'historia', fr: 'l’histoire' },
    { sv: 'geografi', fr: 'la géographie' },
    { sv: 'biologi', fr: 'la biologie' },
    { sv: 'fysik', fr: 'la physique' },
    { sv: 'kemi', fr: 'la chimie' },
    { sv: 'musik', fr: 'la musique' },
    { sv: 'idrott', fr: 'le sport (éducation physique)' },
    { sv: 'bild', fr: 'le dessin (matière)' },
    { sv: 'slöjd', fr: 'l’artisanat (travail manuel)' },
    { sv: 'ett prov', fr: 'un contrôle, une interrogation' },
    { sv: 'en tentamen', fr: 'un examen (à l’université)' },
    { sv: 'en läxa', fr: 'les devoirs' },
    { sv: 'plugga', fr: 'réviser, étudier' },
    { sv: 'läsa', fr: 'lire ; étudier' },
    { sv: 'förstå', fr: 'comprendre' }
  ],

  grammar: [
    {
      title: 'Les matières sans article',
      html: `
<p>En suédois, le nom d’une matière scolaire ne prend <b>pas d’article</b> : on dit « jag pluggar matte » (je révise les maths), « vi läser historia » (nous étudions l’histoire). Pas de « le / la / les ».</p>
<p>Quand on parle des matières en général, l’adjectif se met au <b>neutre</b> (forme en -t), comme dans « det är svårt » :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Matte är <b>svårt</b>.</td><td>Les maths, c’est difficile.</td></tr>
    <tr><td>Svenska är <b>lätt</b>.</td><td>Le suédois, c’est facile.</td></tr>
    <tr><td>Engelska är <b>roligt</b>.</td><td>L’anglais, c’est amusant.</td></tr>
    <tr><td>Idrott är <b>kul</b>.</td><td>Le sport, c’est sympa.</td></tr>
  </tbody>
</table>
<p><i>Remarque :</i> « matte » est normalement un mot en « en » (en matte), mais dans cette tournure sur les matières prises en général, les Suédois utilisent la forme neutre : « matte är svårt ». C’est l’usage qui prime !</p>`
    },
    {
      title: 'Parler de son emploi du temps : ha',
      html: `
<p>Le verbe <b>ha</b> (avoir) sert à dire ce qu’on a cours, comme « j’ai maths à 10 h » :</p>
<ul>
<li><b>Jag har matte klockan tio.</b> — j’ai maths à dix heures.</li>
<li><b>Vi har biologi i rum 12.</b> — nous avons bio en salle 12.</li>
<li><b>Hon har rast klockan elva.</b> — elle a la récré à onze heures.</li>
</ul>
<p>Pour demander : <b>Vad har du för lektion?</b> (quels cours as-tu ?), <b>Vad har du imorgon?</b> (qu’est-ce que tu as demain ?). Réponse possible : <b>Jag har svenska och engelska.</b></p>
<p>Les heures se disent avec <b>klockan</b> : klockan nio (à neuf heures), klockan fem (à cinq heures). Et « halv » = moins la demi-heure : klockan halv tre = 2 h 30 (et non 3 h 30 !).</p>`
    },
    {
      title: 'Les modaux : kan, ska, måste',
      html: `
<p>Les verbes modaux sont conjugués (une seule forme pour toutes les personnes) et le verbe principal reste un <b>infinitif en fin de phrase</b> :</p>
<table class="vocab-table">
  <thead><tr><th>Modal</th><th>Sens</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>kan</b></td><td>pouvoir, savoir (faire)</td><td>Jag <b>kan</b> inte kemi. (je ne connais rien en chimie)</td></tr>
    <tr><td><b>ska</b></td><td>aller + infinitif (futur)</td><td>Jag <b>ska</b> plugga ikväll. (je vais réviser ce soir)</td></tr>
    <tr><td><b>måste</b></td><td>devoir (obligation)</td><td>Jag <b>måste</b> göra läxan. (je dois faire les devoirs)</td></tr>
  </tbody>
</table>
<p>Négation : « inte » après le modal — jag kan <b>inte</b>, jag måste <b>inte</b> (je n’ai pas l’obligation de…). Attention : « jag kan inte » = je ne sais pas / je ne peux pas.</p>`
    },
    {
      title: 'Poser des questions à l’école',
      html: `
<p>Les questions utiles pour parler de l’école :</p>
<ul>
<li><b>Vad har du för lektion?</b> — quels cours as-tu ? (littéralement : « que as-tu pour leçon ? »)</li>
<li><b>När har du prov?</b> — quand as-tu un contrôle ?</li>
<li><b>Vilken klass går du i?</b> — dans quelle classe es-tu ? (littéralement : « dans quelle classe marches-tu ? »)</li>
<li><b>Vem är din lärare i matte?</b> — qui est ton prof de maths ?</li>
</ul>
<p><b>Vad</b> = que / qu’est-ce que, <b>när</b> = quand, <b>vem</b> = qui, <b>var</b> = où. Pour « quel » : <b>vilken</b> avec les mots en « en » (vilken lektion), <b>vilket</b> avec les mots en « ett » (vilket prov).</p>`
    },
    {
      title: 'Donner son opinion : jag tycker att …',
      html: `
<p>Pour donner ton avis, utilise <b>jag tycker att …</b> (je trouve que / je pense que) suivi d’une proposition où le verbe va <b>à la fin</b> :</p>
<ul>
<li><b>Jag tycker att matte är svårt.</b> — je trouve que les maths sont difficiles.</li>
<li><b>Jag tycker att historia är intressant.</b> — je trouve que l’histoire est intéressante.</li>
<li><b>Jag tycker inte att prov är roligt.</b> — je ne trouve pas les contrôles amusants.</li>
</ul>
<p>Adjectifs utiles : <b>lätt</b> (facile) ↔ <b>svårt</b> (difficile), <b>roligt / kul</b> (amusant / sympa) ↔ <b>tråkigt</b> (ennuyeux), <b>viktigt</b> (important). Avec un nom précis, l’adjectif s’accorde normalement : « lektionen är <b>rolig</b> » (en lektion).</p>`
    },
    {
      title: 'L’impératif à l’école',
      html: `
<p>À l’école, le prof utilise l’<b>impératif</b> = la forme de base du verbe (l’infinitif sans « att ») :</p>
<ul>
<li><b>Ta fram boken!</b> — sors le livre ! (ta fram = sortir, prendre)</li>
<li><b>Öppna boken på sidan tolv!</b> — ouvre le livre à la page douze !</li>
<li><b>Skriv ditt namn här!</b> — écris ton nom ici ! (namn est un mot en « ett » → ditt)</li>
<li><b>Arbeta två och två!</b> — travaillez à deux !</li>
<li><b>Sitt stilla!</b> — reste tranquille ! (attention : sitta → sitt, forme raccourcie irrégulière)</li>
</ul>
<p>Pour adoucir un ordre, les Suédois ajoutent « snälla » : « Sitt stilla, snälla ! » (restez tranquilles, s’il vous plaît).</p>`
    }
  ],
  exercises: [
    { id: 'm16-1', type: 'qcm',
      prompt: 'Complète : « Jag ___ matte klockan tio. » (j’ai maths à dix heures)',
      options: ['har', 'är', 'kan', 'ska'],
      answer: 0,
      speakText: 'Jag har matte klockan tio.',
      explain: '« Ha » sert à l’emploi du temps : jag har matte = j’ai cours de maths.' },

    { id: 'm16-2', type: 'qcm',
      prompt: 'Que signifie « en tentamen » ?',
      options: ['un examen à l’université', 'un contrôle en classe', 'une récréation', 'les devoirs'],
      answer: 0,
      explain: 'Tentamen = examen (université) ; prov = contrôle en classe ; rast = récréation ; läxa = devoirs.' },

    { id: 'm16-3', type: 'qcm',
      prompt: 'Complète : « Jag ___ plugga imorgon. » (je vais réviser demain)',
      options: ['ska', 'kan', 'måste', 'är'],
      answer: 0,
      speakText: 'Jag ska plugga imorgon.',
      explain: '« Ska » + infinitif = futur / intention. « Måste » = obligation, « kan » = pouvoir.' },

    { id: 'm16-4', type: 'qcm',
      prompt: 'Complète : « Jag tycker att engelska är ___. » (facile)',
      options: ['lätt', 'lättare', 'lättast', 'lätta'],
      answer: 0,
      speakText: 'Jag tycker att engelska är lätt.',
      explain: 'Matière en général + adjectif au neutre : engelska är lätt. Lättare = plus facile, lättast = le plus facile.' },

    { id: 'm16-5', type: 'qcm',
      prompt: 'Comment dire « Quand as-tu ton contrôle ? »',
      options: ['När har du prov?', 'Vad har du prov?', 'Vem har du prov?', 'Var har du prov?'],
      answer: 0,
      speakText: 'När har du prov?',
      explain: 'När = quand ; prov = contrôle. Vad = que, vem = qui, var = où.' },

    { id: 'm16-6', type: 'qcm',
      prompt: 'Que signifie « Jag förstår inte. »',
      options: ['Je ne comprends pas.', 'Je ne sais pas.', 'Je ne pense pas.', 'Je ne demande pas.'],
      answer: 0,
      speakText: 'Jag förstår inte.',
      explain: 'Förstå = comprendre. « Inte » se place après le verbe conjugué.' },

    { id: 'm16-7', type: 'qcm',
      prompt: 'Complète : « ___ fram boken ! » (sors le livre !)',
      options: ['Ta', 'Tar', 'Tagit', 'Tog'],
      answer: 0,
      speakText: 'Ta fram boken!',
      explain: 'Impératif = forme de base du verbe : ta fram boken ! « Tog » est le passé, « tagit » le supin.' },

    { id: 'm16-8', type: 'qcm',
      prompt: 'Complète : « Min ___ sitter bakom mig. » (camarade de classe)',
      options: ['klasskamrat', 'klass', 'lektion', 'rast'],
      answer: 0,
      speakText: 'Min klasskamrat sitter bakom mig.',
      explain: 'Klasskamrat = camarade de classe (klass + kamrat). « Min » = mon/ma avec un mot en « en ».' },

    { id: 'm16-9', type: 'match',
      prompt: 'Associe chaque matière à sa traduction.',
      pairs: [['matte', 'les maths'], ['kemi', 'la chimie'], ['fysik', 'la physique'], ['biologi', 'la biologie'], ['historia', 'l’histoire'], ['geografi', 'la géographie']] },

    { id: 'm16-10', type: 'match',
      prompt: 'Associe chaque mot à sa traduction.',
      pairs: [['en elev', 'un élève'], ['en lärare', 'un enseignant'], ['en lektion', 'une leçon'], ['en rast', 'une récréation'], ['ett prov', 'un contrôle'], ['en läxa', 'les devoirs']] },

    { id: 'm16-11', type: 'match',
      prompt: 'Associe chaque verbe à sa traduction.',
      pairs: [['plugga', 'réviser'], ['läsa', 'lire'], ['förstå', 'comprendre'], ['skriva', 'écrire'], ['sitta', 'être assis'], ['öppna', 'ouvrir']] },

    { id: 'm16-12', type: 'match',
      prompt: 'Associe chaque question à sa traduction.',
      pairs: [['Vad har du för lektion?', 'Quels cours as-tu ?'], ['När har du prov?', 'Quand as-tu un contrôle ?'], ['Vilken klass går du i?', 'Dans quelle classe es-tu ?'], ['Vem är din lärare?', 'Qui est ton prof ?'], ['Varför läser du svenska?', 'Pourquoi étudies-tu le suédois ?']] },

    { id: 'm16-13', type: 'fill',
      prompt: 'Jag ___ svenska klockan nio. (j’ai cours de suédois)',
      word: 'har',
      bank: ['har', 'är', 'kan', 'ska'],
      explain: '« Ha » pour l’emploi du temps : jag har svenska = j’ai cours de suédois.' },

    { id: 'm16-14', type: 'fill',
      prompt: 'Vi ___ göra läxan ikväll. (nous devons faire les devoirs ce soir)',
      word: 'måste',
      bank: ['måste', 'kan', 'har', 'är'],
      explain: 'Måste = obligation (devoir). Kan = pouvoir, ska = aller + infinitif.' },

    { id: 'm16-15', type: 'fill',
      prompt: 'Jag tycker att kemi är ___. (difficile)',
      word: 'svårt',
      bank: ['svårt', 'svår', 'svåra', 'svårare'],
      explain: 'Matière en général + adjectif au neutre : kemi är svårt. « Svår » est la forme en « en », « svåra » le pluriel.' },

    { id: 'm16-16', type: 'fill',
      prompt: '___ har du rast? (quand as-tu la récréation ?)',
      word: 'När',
      bank: ['När', 'Vad', 'Vem', 'Var'],
      explain: 'När = quand. Vad = que, vem = qui, var = où.' },

    { id: 'm16-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag har engelska klockan tio imorgon.',
      options: ['J’ai anglais à dix heures demain.', 'J’ai la récré à dix heures.', 'Je révise l’anglais à dix heures.', 'J’ai un contrôle d’anglais demain.'],
      answer: 0,
      explain: 'Har engelska = cours d’anglais ; klockan tio = à dix heures ; imorgon = demain.' },

    { id: 'm16-18', type: 'listen',
      prompt: 'Que pense la personne ?',
      sentence: 'Jag tycker att idrott är kul, men matte är tråkigt.',
      options: ['Je trouve le sport sympa, mais les maths sont ennuyeuses.', 'J’aime les maths, mais je déteste le sport.', 'Je révise le sport et les maths.', 'Le sport est facile, mais les maths sont difficiles.'],
      answer: 0,
      explain: 'Tycker att det är kul = je trouve que c’est sympa ; tråkigt = ennuyeux.' },

    { id: 'm16-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Provet är imorgon, så jag måste plugga ikväll.',
      options: ['Le contrôle est demain, je dois réviser ce soir.', 'Le contrôle est hier, j’ai révisé ce matin.', 'J’ai un examen la semaine prochaine.', 'Je vais sortir ce soir, le contrôle est facile.'],
      answer: 0,
      explain: 'Provet = le contrôle (forme définie) ; måste = je dois ; ikväll = ce soir.' },

    { id: 'm16-20', type: 'listen',
      prompt: 'Que demande le professeur ?',
      sentence: 'Ta fram boken och öppna den på sidan fem!',
      options: ['Sors le livre et ouvre à la page cinq !', 'Ferme le livre et sers-toi !', 'Écris ton nom à la page cinq !', 'Lisez la leçon à voix haute !'],
      answer: 0,
      explain: 'Ta fram = sors / prends ; öppna = ouvre ; sidan fem = la page cinq.' },

    { id: 'm16-21', type: 'dictee',
      prompt: 'Écoute et écris le nombre « seize » (6 lettres).',
      text: 'sexton',
      explain: 'S-E-X-T-O-N : « sexton » = seize. Attention, ne pas confondre avec 60 = « sextio » !' },

    { id: 'm16-22', type: 'dictee',
      prompt: 'Écoute et écris le nombre « dix-sept » (7 lettres).',
      text: 'sjutton',
      explain: 'S-J-U-T-T-O-N : « sjutton » = dix-sept. (13 = tretton, 16 = sexton.)' },

    { id: 'm16-23', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « J’ai maths à neuf heures. »',
      text: 'Jag har matte klockan nio.',
      explain: '« Klockan nio » = à neuf heures. Matte sans article : jag har matte.' },

    { id: 'm16-24', type: 'translate',
      fr: 'J’ai un contrôle demain.',
      answer: 'Jag har prov imorgon.',
      accept: ['Jag har prov imorgon.'],
      speakText: 'Jag har prov imorgon.',
      explain: 'Har prov = avoir un contrôle ; imorgon = demain.' },

    { id: 'm16-25', type: 'translate',
      fr: 'Je révise les maths ce soir.',
      answer: 'Jag pluggar matte ikväll.',
      accept: ['Jag pluggar matte ikväll.', 'Jag ska plugga matte ikväll.'],
      speakText: 'Jag pluggar matte ikväll.',
      explain: 'Plugga = réviser / étudier ; matte sans article ; ikväll = ce soir.' },

    { id: 'm16-26', type: 'translate',
      fr: 'Quels cours as-tu à dix heures ?',
      answer: 'Vad har du för lektion klockan tio?',
      accept: ['Vad har du för lektion klockan tio?', 'Vilken lektion har du klockan tio?'],
      speakText: 'Vad har du för lektion klockan tio?',
      explain: '« Vad har du för …? » = que / quelles … as-tu ?' },

    { id: 'm16-27', type: 'translate',
      fr: 'Je trouve que l’histoire est intéressante.',
      answer: 'Jag tycker att historia är intressant.',
      accept: ['Jag tycker att historia är intressant.'],
      speakText: 'Jag tycker att historia är intressant.',
      explain: 'Tycker att + proposition ; une matière en général prend l’adjectif au neutre : intressant.' },

    { id: 'm16-28', type: 'translate',
      fr: 'Ouvre le livre à la page huit !',
      answer: 'Öppna boken på sidan åtta!',
      accept: ['Öppna boken på sidan åtta!', 'Öppna boken på sida åtta!'],
      speakText: 'Öppna boken på sidan åtta!',
      explain: 'Impératif « öppna » ; på sidan åtta = à la page huit.' }
  ]
};
