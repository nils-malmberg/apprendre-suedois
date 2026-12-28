/* ============================================================
   Module 9 — Le futur et les verbes modaux (ska / vill / kan / måste)
   ============================================================ */
window.Module09 = {
  id: '9',
  title: 'Futur & verbes modaux',
  intro: 'Parler de ses projets, exprimer le vouloir, la capacité, l’obligation. Le suédois n’a pas de « futur conjugué » : on utilise le modal « ska » + infinitif. Et les quatre modaux à connaître : ska, vill, kan, måste.',

  vocab: [
    { sv: 'ska', fr: 'aller (futur) / devoir (modal)' },
    { sv: 'vill', fr: 'vouloir (présent de vilja)' },
    { sv: 'kan', fr: 'pouvoir (présent de kunna)' },
    { sv: 'måste', fr: 'devoir / il faut (obligation)' },
    { sv: 'får', fr: 'pouvoir / avoir le droit (présent de få)' },
    { sv: 'imorgon', fr: 'demain' },
    { sv: 'på kvällen', fr: 'le soir' },
    { sv: 'på helgen', fr: 'le week-end' },
    { sv: 'nästa vecka', fr: 'la semaine prochaine' },
    { sv: 'resa', fr: 'voyager (inf.)' },
    { sv: 'städa', fr: 'faire le ménage (inf.)' },
    { sv: 'laga mat', fr: 'cuisiner' },
    { sv: 'handla', fr: 'faire des courses (inf.)' },
    { sv: 'ringa', fr: 'appeler (inf.)' },
    { sv: 'skriva', fr: 'écrire (inf.)' },
    { sv: 'läsa', fr: 'lire (inf.)' },
    { sv: 'träna', fr: 's’entraîner (inf.)' },
    { sv: 'börja', fr: 'commencer (inf.)' },
    { sv: 'sluta', fr: 'finir / arrêter (inf.)' },
    { sv: 'plan', fr: 'projet / plan' },
    { sv: 'tid', fr: 'temps / heure' },
    { sv: 'sen', fr: 'tard (adj., familier de sent)' }
  ],

  grammar: [
    {
      title: 'Le futur avec « ska » : le futur sans temps futur',
      html: `
<p>Le suédois n’a pas de futur conjugué. Pour dire « je vais faire… / je dois faire… », on utilise <b>ska + infinitif</b> :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Jag <b>ska</b> resa i augusti.</td><td>Je vais voyager en août.</td></tr>
    <tr><td>Vi <b>ska</b> städa på helgen.</td><td>Nous allons faire le ménage le week-end.</td></tr>
    <tr><td>Hon <b>ska</b> börja jobba i mars.</td><td>Elle va commencer à travailler en mars.</td></tr>
  </tbody>
</table>
<p><b>ska</b> est invariant : il est pareil pour toutes les personnes (jag ska, du ska, vi ska…). Après ska, le verbe reste à l’<b>infinitif</b>.</p>
<p>Négation : « inte » après ska → <i>Jag ska <b>inte</b> resa.</i> (Je ne vais pas voyager.)</p>
<p>Question : <i><b>Ska</b> du komma imorgon?</i> (Tu viens demain ?)</p>`
    },
    {
      title: 'Les quatre modaux : vill, kan, måste, får',
      html: `
<p>Les verbes modaux suivent la même structure : <b>modal (présent) + infinitif</b>.</p>
<table class="vocab-table">
  <thead><tr><th>Modal</th><th>Sens</th><th>Exemple</th></tr></thead>
  <tbody>
    <tr><td><b>vill</b></td><td>vouloir</td><td>Jag <b>vill</b> handla. (Je veux faire des courses.)</td></tr>
    <tr><td><b>kan</b></td><td>pouvoir (capacité)</td><td>Jag <b>kan</b> prata svenska lite. (Je peux parler un peu suédois.)</td></tr>
    <tr><td><b>måste</b></td><td>devoir (obligation)</td><td>Jag <b>måste</b> jobba imorgon. (Je dois travailler demain.)</td></tr>
    <tr><td><b>får</b></td><td>pouvoir (permission)</td><td>Jag <b>får</b> inte röka här. (Je ne peux pas fumer ici.)</td></tr>
  </tbody>
</table>
<p>Attention à la nuance : <b>kan</b> = capacité (« je suis capable de »), <b>får</b> = permission (« on m’autorise à »). « Kan jag…? » = « est-ce que je peux… ? » (politique), « Får jag…? » = « est-ce qu’on a le droit… ? »</p>`
    },
    {
      title: 'Quand ? imorgon, på kvällen, på helgen…',
      html: `
<p>Les expressions de temps vont en tête de phrase (V2 !) ou en fin de phrase :</p>
<ul>
  <li><i><b>Imorgon</b> ska <b>jag</b> resa.</i> — Demain, je vais voyager.</li>
  <li><i><b>På kvällen</b> ska <b>vi</b> laga mat.</i> — Le soir, nous allons cuisiner.</li>
  <li><i><b>På helgen</b> ska <b>du</b> städa.</i> — Le week-end, tu vas faire le ménage.</li>
</ul>
<p>« <b>På helgen</b> » = le week-end (prochain, en général). « <b>Nästa vecka</b> » = la semaine prochaine. « <b>Idag</b> » = aujourd’hui (rappel du module 4).</p>
<p>Exemple complet : <i>Imorgon ska jag börja jobba, men jag måste handla först.</i> (Demain je commence à travailler, mais je dois faire des courses d’abord.)</p>`
    }
  ],

  exercises: [
    {
      id: 'm9-1', type: 'qcm',
      prompt: 'Jag ___ resa i augusti. (futur)',
      options: ['ska', 'skall', 'skulle', 'skär'],
      answer: 0,
      speakText: 'Jag ska resa i augusti.',
      explain: '« Ska » + infinitif = futur. « Ska » est pareil pour toutes les personnes.'
    },
    {
      id: 'm9-2', type: 'qcm',
      prompt: '___ du komma imorgon?',
      options: ['Ska', 'Skall', 'Skulle', 'Skor'],
      answer: 0,
      speakText: 'Ska du komma imorgon?',
      explain: 'Question oui/non : le modal « ska » passe en tête. « Ska du komma? » = tu viens ?'
    },
    {
      id: 'm9-3', type: 'qcm',
      prompt: 'Jag ___ handla bröd och mjölk. (vouloir)',
      options: ['vill', 'kan', 'måste', 'ska'],
      answer: 0,
      speakText: 'Jag vill handla bröd och mjölk.',
      explain: '« Vill » = vouloir (présent de vilja). « Vill » + infinitif.'
    },
    {
      id: 'm9-4', type: 'qcm',
      prompt: 'Jag ___ prata svenska lite. (pouvoir, capacité)',
      options: ['kan', 'får', 'måste', 'vill'],
      answer: 0,
      speakText: 'Jag kan prata svenska lite.',
      explain: '« Kan » = pouvoir au sens de capacité : « je suis capable de parler suédois ».'
    },
    {
      id: 'm9-5', type: 'qcm',
      prompt: 'Jag ___ jobba imorgon. (devoir, obligation)',
      options: ['måste', 'får', 'vill', 'ska'],
      answer: 0,
      speakText: 'Jag måste jobba imorgon.',
      explain: '« Måste » = devoir (obligation). « Måste » est invariable : jag måste, du måste…'
    },
    {
      id: 'm9-6', type: 'qcm',
      prompt: 'Jag ___ inte röka här. (pas le droit)',
      options: ['får', 'kan', 'vill', 'bör'],
      answer: 0,
      speakText: 'Jag får inte röka här.',
      explain: '« Får » = avoir le droit. « Får inte » = ne pas avoir le droit (permission, pas capacité).'
    },
    {
      id: 'm9-7', type: 'qcm',
      prompt: 'Vi ___ städa på helgen.',
      options: ['ska', 'städar', 'städade', 'städa'],
      answer: 0,
      speakText: 'Vi ska städa på helgen.',
      explain: 'Futur : « ska » + infinitif « städa ». Pas de verbe conjugué après ska.'
    },
    {
      id: 'm9-8', type: 'qcm',
      prompt: 'Imorgon ___ jag resa. (V2 !)',
      options: ['ska', 'reser', 'rese', 'resa'],
      answer: 0,
      speakText: 'Imorgon ska jag resa.',
      explain: 'V2 : « imorgon » + verbe (« ska ») + sujet. « Ska » tient la 2ᵉ position.'
    },
    {
      id: 'm9-9', type: 'match',
      prompt: 'Associe chaque modal à son sens.',
      pairs: [['vill', 'vouloir'], ['kan', 'pouvoir (capacité)'], ['måste', 'devoir (obligation)'], ['får', 'pouvoir (permission)'], ['ska', 'aller (futur)']]
    },
    {
      id: 'm9-10', type: 'match',
      prompt: 'Associe chaque expression de temps à sa traduction.',
      pairs: [['imorgon', 'demain'], ['på kvällen', 'le soir'], ['på helgen', 'le week-end'], ['nästa vecka', 'la semaine prochaine'], ['idag', 'aujourd’hui']]
    },
    {
      id: 'm9-11', type: 'fill',
      prompt: 'Jag vill ___ en film på kvällen. (voir)',
      word: 'se',
      bank: ['se', 'ser', 'såg', 'söder'],
      explain: 'Après « vill », le verbe reste à l’infinitif : « se » (voir).'
    },
    {
      id: 'm9-12', type: 'fill',
      prompt: 'Hon ska ___ bröd och mjölk. (faire des courses)',
      word: 'handla',
      bank: ['handla', 'handlar', 'handlade', 'handlat'],
      explain: 'Après « ska », infinitif : « handla » (faire des courses).'
    },
    {
      id: 'm9-13', type: 'fill',
      prompt: 'Jag ska ___ mat till middag. (cuisiner)',
      word: 'laga',
      bank: ['laga', 'lagade', 'lago', 'lagar'],
      explain: '« Laga mat » = cuisiner. Après « ska » : « laga » (infinitif).'
    },
    {
      id: 'm9-14', type: 'fill',
      prompt: 'Jag kan ___ svenska och engelska. (parler)',
      word: 'prata',
      bank: ['prata', 'pratar', 'pratade', 'pratat'],
      explain: 'Après « kan », infinitif : « prata ».'
    },
    {
      id: 'm9-15', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Imorgon ska jag börja jobba.',
      options: ['Demain, je commence à travailler.', 'Hier, je travaillais.', 'Aujourd’hui, je travaille.', 'Demain, je vais au travail.'],
      answer: 0,
      explain: '« Imorgon » = demain. « Ska börja » = vais commencer. V2 : « imorgon ska jag ».'
    },
    {
      id: 'm9-16', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag vill handla bröd och mjölk.',
      options: ['Je veux acheter du pain et du lait.', 'Je voudrais un café et un thé.', 'Je dois faire le ménage.', 'Je peux parler suédois.'],
      answer: 0,
      explain: '« Jag vill handla… » = je veux acheter…'
    },
    {
      id: 'm9-17', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'måste',
      explain: 'M-Å-S-T-E : « måste » (devoir, obligation).'
    },
    {
      id: 'm9-18', type: 'dictee',
      prompt: 'Écoute et écris le mot (7 lettres).',
      text: 'imorgon',
      explain: 'I-M-O-R-G-O-N : « imorgon » (demain).'
    },
    {
      id: 'm9-19', type: 'dictee',
      prompt: 'Écoute et écris le mot (7 lettres).',
      text: 'kvällen',
      explain: 'K-V-Ä-L-L-E-N : « kvällen » (le soir, défini).'
    },
    {
      id: 'm9-20', type: 'translate',
      fr: 'Demain, je vais voyager.',
      answer: 'Imorgon ska jag resa.',
      accept: ['Imorgon ska jag resa.', 'Jag ska resa imorgon.'],
      speakText: 'Imorgon ska jag resa.',
      explain: 'Futur : « ska » + infinitif. V2 possible : « Imorgon ska jag… ».'
    },
    {
      id: 'm9-21', type: 'translate',
      fr: 'Je veux cuisiner ce soir.',
      answer: 'Jag vill laga mat på kvällen.',
      accept: ['Jag vill laga mat på kvällen.'],
      speakText: 'Jag vill laga mat på kvällen.',
      explain: '« Laga mat » = cuisiner. « På kvällen » = le soir. « Vill » = vouloir (pas « ska » = futur).'
    },
    {
      id: 'm9-22', type: 'translate',
      fr: 'Je dois travailler demain.',
      answer: 'Jag måste jobba imorgon.',
      accept: ['Jag måste jobba imorgon.'],
      speakText: 'Jag måste jobba imorgon.',
      explain: '« Måste » + infinitif = devoir faire. « Imorgon » = demain.'
    }
  ]
};
