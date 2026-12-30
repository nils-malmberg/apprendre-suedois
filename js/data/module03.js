/* ============================================================
   Module 03 — Nombres, heures & routine (Kapitel 3)
   ============================================================ */
window.Module03 = {
  id: '3',
  title: 'Nombres, heures & routine',
  intro: 'Les nombres, dire l’heure, parler de ses jours et raconter sa journée, du réveil au coucher. L’équivalent du Kapitel 3 de Rivstart A1+A2.',

  vocab: [
    { sv: 'noll', fr: 'zéro' },
    { sv: 'tjugo', fr: 'vingt' },
    { sv: 'trettio', fr: 'trente' },
    { sv: 'hundra', fr: 'cent' },
    { sv: 'tusen', fr: 'mille' },
    { sv: 'klockan', fr: 'l’heure (dans les expressions horaires)' },
    { sv: 'en timme', fr: 'une heure (durée)' },
    { sv: 'idag', fr: 'aujourd’hui' },
    { sv: 'imorgon', fr: 'demain' },
    { sv: 'måndag', fr: 'lundi' },
    { sv: 'tisdag', fr: 'mardi' },
    { sv: 'onsdag', fr: 'mercredi' },
    { sv: 'torsdag', fr: 'jeudi' },
    { sv: 'fredag', fr: 'vendredi' },
    { sv: 'lördag', fr: 'samedi' },
    { sv: 'söndag', fr: 'dimanche' },
    { sv: 'vaknar', fr: 'se réveille (vaknar)' },
    { sv: 'går upp', fr: 'se lève (går upp)' },
    { sv: 'äter frukost', fr: 'prend le petit-déjeuner' },
    { sv: 'duschar', fr: 'prend une douche' },
    { sv: 'jobbar', fr: 'travaille (jobbar)' },
    { sv: 'går och lägger sig', fr: 'se couche (går och lägger sig)' },
    { sv: 'somnar', fr: 's’endort (somnar)' },
    { sv: 'alltid', fr: 'toujours' },
    { sv: 'ibland', fr: 'parfois' },
    { sv: 'aldrig', fr: 'jamais' },
  ],

  grammar: [
    {
      title: 'Les nombres de 0 à 20',
      html: `
  <p>À connaître par cœur — attention, de 11 à 19, le suédois invente de nouveaux mots :</p>
  <table class="vocab-table">
    <thead><tr><th>Nombre</th><th>Mot</th><th>Nombre</th><th>Mot</th></tr></thead>
    <tbody>
      <tr><td>0</td><td>noll</td><td>11</td><td><b>elva</b></td></tr>
      <tr><td>1</td><td>en</td><td>12</td><td><b>tolv</b></td></tr>
      <tr><td>2</td><td>två</td><td>13</td><td><b>tretton</b></td></tr>
      <tr><td>3</td><td>tre</td><td>14</td><td><b>fjorton</b></td></tr>
      <tr><td>4</td><td>fyra</td><td>15</td><td><b>femton</b></td></tr>
      <tr><td>5</td><td>fem</td><td>16</td><td><b>sexton</b></td></tr>
      <tr><td>6</td><td>sex</td><td>17</td><td><b>sjutton</b></td></tr>
      <tr><td>7</td><td>sju</td><td>18</td><td><b>arton</b></td></tr>
      <tr><td>8</td><td>åtta</td><td>19</td><td><b>nitton</b></td></tr>
      <tr><td>9</td><td>nio</td><td>20</td><td><b>tjugo</b></td></tr>
      <tr><td>10</td><td>tio</td><td></td><td></td></tr>
    </tbody>
  </table>
  <p>⚠️ Pièges classiques pour un francophone : 13 = <b>tretton</b> (pas « trettio », qui = 30 !), 16 = <b>sexton</b> (pas « sextio » = 60 !), 17 = <b>sjutton</b>, 20 = <b>tjugo</b> (pas « tvåttio »).</p>`
    },
    {
      title: 'Les dizaines et au-delà',
      html: `
  <p>Les dizaines se terminent en <b>-tio</b> : trettio (30), fyrtio (40), femtio (50), sextio (60), sjuttio (70), åttio (80), nittio (90).</p>
  <p><b>Règle d’or</b> : dans un nombre composé, l’unité passe AVANT la dizaine — contrairement au français « vingt-deux » :</p>
  <ul>
    <li>21 = <b>tjugoen</b> (vingt-et-un → « vingt une »)</li>
    <li>22 = <b>tjugotvå</b> · 31 = trettioett · 47 = fyrtiosju</li>
    <li>102 = <b>hundratvå</b> · 1 000 = <b>tusen</b> · 1 000 000 = en miljon</li>
  </ul>
  <p>💡 Astuce : « tjugotvå » se lit « deux vingt » — imaginez les dix-sept à l’envers !</p>`
    },
    {
      title: 'Dire l’heure',
      html: `
  <p>Pour demander : <em><strong>Vilken tid är det?</strong></em> (quelle heure est-il ?) — ou <em>Hur är klockan?</em></p>
  <p>On annonce l’heure avec <b>klockan</b>, puis on compte <b>par rapport à l’heure qui arrive</b> :</p>
  <table class="vocab-table">
    <thead><tr><th>Heure</th><th>Suédois</th><th>À retenir</th></tr></thead>
    <tbody>
      <tr><td>9h15</td><td>Klockan är <b>kvart över</b> nio.</td><td>quart après neuf</td></tr>
      <tr><td>9h20</td><td>Klockan är <b>tio över</b> nio.</td><td>dix après neuf</td></tr>
      <tr><td>9h30</td><td>Klockan är <b>halv</b> tio.</td><td>« demi-dix » = 9h30 !</td></tr>
      <tr><td>9h40</td><td>Klockan är <b>tio i</b> tio.</td><td>dix avant dix</td></tr>
      <tr><td>9h45</td><td>Klockan är <b>kvart i</b> tio.</td><td>quart avant dix</td></tr>
      <tr><td>9h55</td><td>Klockan är <b>fem i</b> tio.</td><td>cinq avant dix</td></tr>
    </tbody>
  </table>
  <p>⚠️ <b>Halv</b> est un piège : « halv tio » = 9h30, PAS 10h30 ! On compte toujours vers l’heure qui <b>arrive</b>. Pour l’heure exacte, on peut aussi dire « klockan är nio och trettio », mais retiens d’abord <b>kvart över / halv / kvart i</b>.</p>`
    },
    {
      title: 'Jours, mois et dates',
      html: `
  <p>Les jours : <em>måndag, tisdag, onsdag, torsdag, fredag, lördag, söndag</em>. Pour dire la date :</p>
  <ul>
    <li><b>Idag är det måndag.</b> (aujourd’hui, c’est lundi) — structure figée « det är » + jour</li>
    <li><b>på</b> + jour : <em>Vi ses <b>på</b> fredag.</em> (on se voit vendredi)</li>
    <li><b>i</b> + mois/année : <em>Jag föddes <b>i</b> mars.</em> · <em>i 2026</em></li>
    <li><b>den</b> + nombre + mois : <em>den 12 mars</em> (le 12 mars)</li>
  </ul>
  <p>💡 Les jours et mois ne prennent PAS de majuscule en suédois : <em>måndag, juni</em> (contrairement au français).</p>`
    },
    {
      title: 'Raconter sa journée : les verbes réflexifs',
      html: `
  <p>Beaucoup de verbes de routine sont <strong>réflexifs</strong> (avec <em>sig</em>, « se ») :</p>
  <table class="vocab-table">
    <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
    <tbody>
      <tr><td><b>vakna</b> → jag vaknar</td><td>se réveiller</td></tr>
      <tr><td><b>gå upp</b> → jag går upp</td><td>se lever</td></tr>
      <tr><td><b>klä på sig</b> → jag klär på sig</td><td>s’habiller</td></tr>
      <tr><td><b>lägga sig</b> → jag lägger <b>mig</b></td><td>se coucher (mig, dig, sig…)</td></tr>
      <tr><td><b>somna</b> → jag somnar</td><td>s’endormir</td></tr>
    </tbody>
  </table>
  <p>La journée type : <em>Jag vaknar klockan sju och går upp direkt. Jag duschar, äter frukost och går sedan till jobbet.</em> (au travail)</p>
  <p>Les adverbes de fréquence : <b>alltid</b> (toujours), <b>ofta</b> (souvent), <b>ibland</b> (parfois), <b>aldrig</b> (jamais), <b>varje</b> (chaque) : <em>Jag somnar alltid klockan elva.</em> · <em>Jag äter frukost varje morgon.</em></p>`
    },
    {
      title: 'L’impératif : donner des ordres',
      html: `
  <p>L’impératif = la forme de base du verbe, sans sujet. Pas de terminaison, comme au présent… mais on enlève le « -r » des verbes du 1ᵉʳ groupe :</p>
  <table class="vocab-table">
    <thead><tr><th>Verbe</th><th>Impératif</th><th>Présent</th></tr></thead>
    <tbody>
      <tr><td>att dricka (boire)</td><td><b>Drick!</b></td><td>dricker</td></tr>
      <tr><td>att sova (dormir)</td><td><b>Sov!</b></td><td>sover</td></tr>
      <tr><td>att äta (manger)</td><td><b>Ät!</b></td><td>äter</td></tr>
      <tr><td>att ta (prendre)</td><td><b>Ta!</b></td><td>tar</td></tr>
      <tr><td>att vila (se reposer)</td><td><b>Vila!</b></td><td>vilar</td></tr>
    </tbody>
  </table>
  <p>Exemples : <em>Prata svenska!</em> (Parlez suédois !) · <em>Sov gott!</em> (Dors bien !) · <em>Krya på dig!</em> (Rétablis-toi vite ! — expression figée)</p>
  <p>💡 À la négation : <em>Ta inte boken!</em> (Ne prends pas le livre !)</p>`
    },
  ],

  exercises: [
    {
      id: 'm3-1', type: 'qcm',
      prompt: 'Comment dit-on « 13 » ?',
      options: ['totion', 'trettio', 'tretton', 'tjugotretton'],
      answer: 2,
      speakText: 'tretton',
      explain: '13 = tretton. Attention : « trettio » = 30 !',
    },
    {
      id: 'm3-2', type: 'qcm',
      prompt: 'Comment dit-on « 16 » ?',
      options: ['sextio', 'sexton', 'tjugosex', 'tiox'],
      answer: 1,
      speakText: 'sexton',
      explain: '16 = sexton. « sextio » = 60, « tjugosex » = 26.',
    },
    {
      id: 'm3-3', type: 'qcm',
      prompt: 'Comment dit-on « 21 » ?',
      options: ['en tjugo', 'tjugoen', 'tjugo och en', 'tjugotvå'],
      answer: 1,
      speakText: 'tjugoen',
      explain: 'L’unité passe avant la dizaine : tjugoen (21), tjugotvå (22).',
    },
    {
      id: 'm3-4', type: 'qcm',
      prompt: 'Klockan är ___. (14h30)',
      options: ['halv två', 'halv tre', 'kvart i tre', 'tre och halv'],
      answer: 1,
      speakText: 'Klockan är halv tre.',
      explain: '« Halv tre » = demi-trois = 14h30 : on annonce toujours l’heure qui ARRIVE.',
    },
    {
      id: 'm3-5', type: 'qcm',
      prompt: 'Klockan är kvart i ___. (15h45)',
      options: ['fyra', 'tre', 'fem', 'två'],
      answer: 0,
      speakText: 'Klockan är kvart i fyra.',
      explain: '15h45 = un quart avant quatre → kvart i fyra.',
    },
    {
      id: 'm3-6', type: 'qcm',
      prompt: 'Idag är det ___. (samedi)',
      options: ['fredag', 'torsdag', 'lördag', 'söndag'],
      answer: 2,
      speakText: 'Idag är det lördag.',
      explain: 'lördag = samedi. Structure figée : « idag är det » + jour.',
    },
    {
      id: 'm3-7', type: 'qcm',
      prompt: 'Vi ses ___ måndag.',
      options: ['i', 'på', 'den', 'om'],
      answer: 1,
      speakText: 'Vi ses på måndag.',
      explain: 'Devant un jour de la semaine : « på ». « i » c’est pour les mois et les années.',
    },
    {
      id: 'm3-8', type: 'qcm',
      prompt: 'Quelle expression figée utilise-t-on pour souhaiter une bonne nuit ?',
      options: ['Sov bra!', 'Sover gott!', 'Sova gott!', 'Sov gott!'],
      answer: 3,
      speakText: 'Sov gott!',
      explain: 'Impératif de sova = « sov ». Expression figée : Sov gott ! (dors bien !)',
    },
    {
      id: 'm3-9', type: 'match',
      prompt: 'Associez les nombres de 11 à 20.',
      pairs: [
        ['elva', '11'],
        ['tolv', '12'],
        ['tretton', '13'],
        ['fjorton', '14'],
        ['femton', '15'],
        ['sjutton', '17'],
        ['tjugo', '20'],
      ],
    },
    {
      id: 'm3-10', type: 'match',
      prompt: 'Associez les dizaines.',
      pairs: [
        ['trettio', '30'],
        ['fyrtio', '40'],
        ['femtio', '50'],
        ['sextio', '60'],
        ['sjuttio', '70'],
        ['åttio', '80'],
      ],
    },
    {
      id: 'm3-11', type: 'match',
      prompt: 'Associez les jours de la semaine.',
      pairs: [
        ['måndag', 'lundi'],
        ['tisdag', 'mardi'],
        ['onsdag', 'mercredi'],
        ['torsdag', 'jeudi'],
        ['fredag', 'vendredi'],
        ['lördag', 'samedi'],
        ['söndag', 'dimanche'],
      ],
    },
    {
      id: 'm3-12', type: 'match',
      prompt: 'Associez les expressions de l’heure.',
      pairs: [
        ['kvart över', 'quart après'],
        ['halv', 'demi (heure suivante)'],
        ['kvart i', 'quart avant'],
        ['fem i', 'cinq avant'],
        ['tio över', 'dix après'],
      ],
    },
    {
      id: 'm3-13', type: 'fill',
      prompt: 'Complétez : Klockan är halv ___. (17h30)',
      word: 'fyra',
      bank: ['fyra', 'fem', 'sex', 'två'],
      explain: '17h30 = demi-dix-sept → on annonce l’heure qui arrive : halv fyra.',
    },
    {
      id: 'm3-14', type: 'fill',
      prompt: 'Complétez : Jag har födelsedagen den 15 ___. (juillet)',
      word: 'juli',
      bank: ['juli', 'juni', 'augusti', 'mars'],
      explain: 'juli = juillet. Date : « den » + nombre + mois.',
    },
    {
      id: 'm3-15', type: 'fill',
      prompt: 'Complétez : ___ söndag vilar jag hemma. (Le dimanche)',
      word: 'På',
      bank: ['På', 'I', 'Den', 'Om'],
      explain: 'Jour de la semaine → « på ». « På söndag » = le dimanche.',
    },
    {
      id: 'm3-16', type: 'fill',
      prompt: 'Complétez : Jag dricker kaffe ___ morgon. (chaque)',
      word: 'varje',
      bank: ['varje', 'en', 'alla', 'vissa'],
      explain: 'varje = chaque (devant un nom singulier) : varje morgon.',
    },
    {
      id: 'm3-17', type: 'listen',
      prompt: 'Quelle heure est-il ?',
      sentence: 'Klockan är kvart över nio.',
      options: ['9h45', '9h15', '8h45', '9h30'],
      answer: 1,
      explain: 'kvart över nio = quart après neuf = 9h15.',
    },
    {
      id: 'm3-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag vaknar klockan sju och äter frukost direkt.',
      options: [
        'Je me réveille à 7h et je prends le petit-déjeuner tout de suite.',
        'Je me couche à 7h et je dîne.',
        'Je me réveille à 19h et je prends le petit-déjeuner.',
        'Je me réveille à 7h et je vais au lit.',
      ],
      answer: 0,
      explain: 'vaknar = se réveille ; klockan sju = à 7h ; äter frukost = prend le petit-déjeuner.',
    },
    {
      id: 'm3-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Imorgon är det onsdag, men idag är det tisdag.',
      options: [
        'Demain, c’est mardi, mais aujourd’hui c’est mercredi.',
        'Demain, c’est mercredi, mais aujourd’hui c’est mardi.',
        'Aujourd’hui, c’est mercredi.',
        'Demain, c’est lundi.',
      ],
      answer: 1,
      explain: 'imorgon = demain ; onsdag = mercredi ; tisdag = mardi.',
    },
    {
      id: 'm3-20', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Hon somnar aldrig klockan elva på fredagar.',
      options: [
        'Elle s’endort toujours à 23h le vendredi.',
        'Elle ne s’endort jamais à 23h le vendredi.',
        'Elle se lève à 23h le vendredi.',
        'Elle travaille le vendredi soir.',
      ],
      answer: 1,
      explain: 'aldrig = jamais ; somnar = s’endort ; klockan elva = à 23h.',
    },
    {
      id: 'm3-21', type: 'dictee',
      prompt: 'Dictée — écrivez le nombre (7 lettres).',
      text: 'tretton',
      explain: 'T-R-E-T-T-O-N : 13. Pas « trettio » (30) !',
    },
    {
      id: 'm3-22', type: 'dictee',
      prompt: 'Dictée — écrivez le jour (6 lettres).',
      text: 'måndag',
      explain: 'M-Å-N-D-A-G : lundi. Pas de majuscule en suédois !',
    },
    {
      id: 'm3-23', type: 'dictee',
      prompt: 'Dictée — écrivez la phrase (4 mots).',
      text: 'Klockan är halv två.',
      explain: 'K-L-O-C-K-A-N Ä-R H-A-L-V T-V-Å : « il est une heure et demie » — « halv två » = demi-deux = 1h30 !',
    },
    {
      id: 'm3-24', type: 'translate',
      fr: 'Il est dix heures et demie.',
      answer: 'Klockan är halv elva.',
      accept: ['Klockan är halv elva'],
      speakText: 'Klockan är halv elva.',
      explain: '10h30 = « demi-onze » → halv elva. On compte toujours vers l’heure qui ARRIVE.',
    },
    {
      id: 'm3-25', type: 'translate',
      fr: 'Je me lève à sept heures.',
      answer: 'Jag går upp klockan sju.',
      accept: ['Jag står upp klockan sju.'],
      speakText: 'Jag går upp klockan sju.',
      explain: 'gå upp / stå upp = se lever ; klockan sju = à 7h.',
    },
    {
      id: 'm3-26', type: 'translate',
      fr: 'Je travaille tous les jours.',
      answer: 'Jag jobbar varje dag.',
      accept: ['Jag arbetar varje dag.'],
      speakText: 'Jag jobbar varje dag.',
      explain: 'varje dag = chaque jour, tous les jours (devant un nom singulier).',
    },
    {
      id: 'm3-27', type: 'translate',
      fr: 'On se voit vendredi.',
      answer: 'Vi ses på fredag.',
      accept: ['Vi syns på fredag.'],
      speakText: 'Vi ses på fredag.',
      explain: 'på + jour de la semaine ; « vi ses » = on se voit.',
    },
  ]
};
