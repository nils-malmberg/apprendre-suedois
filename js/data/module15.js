/* ============================================================
   Module 15 — Santé et corps  [A2]
   ============================================================ */
window.Module15 = {
  id: '15',
  title: 'Santé & corps',
  intro: 'Parler du corps, décrire une douleur, raconter une maladie et demander de l’aide : « jag har ont i huvudet » (j’ai mal à la tête), « jag mår illa » (je me sens mal), « jag behöver en läkare » (j’ai besoin d’un médecin). Le vocabulaire du corps, des maladies et du docteur, avec la structure essentielle « har ont i… ».',

  vocab: [
    { sv: 'huvud', fr: 'tête' },
    { sv: 'öga', fr: 'œil (pluriel : ögon)' },
    { sv: 'näsa', fr: 'nez' },
    { sv: 'mun', fr: 'bouche' },
    { sv: 'tand', fr: 'dent (pluriel : tänder)' },
    { sv: 'öra', fr: 'oreille' },
    { sv: 'hals', fr: 'gorge / cou' },
    { sv: 'arm', fr: 'bras' },
    { sv: 'hand', fr: 'main' },
    { sv: 'mage', fr: 'ventre' },
    { sv: 'rygg', fr: 'dos' },
    { sv: 'knä', fr: 'genou' },
    { sv: 'ben', fr: 'jambe' },
    { sv: 'fot', fr: 'pied (pluriel : fötter)' },
    { sv: 'feber', fr: 'fièvre' },
    { sv: 'förkylning', fr: 'rhume' },
    { sv: 'huvudvärk', fr: 'mal de tête' },
    { sv: 'hosta', fr: 'toux' },
    { sv: 'illamående', fr: 'nausée / malaise' },
    { sv: 'allergi', fr: 'allergie' },
    { sv: 'läkare', fr: 'médecin' },
    { sv: 'apotek', fr: 'pharmacie' },
    { sv: 'medicin', fr: 'médicament' },
    { sv: 'recept', fr: 'ordonnance' }
  ],

  grammar: [
    {
      title: '« Jag har ont i… » : j’ai mal à…',
      html: `
<p>Pour dire <b>j’ai mal à la tête / au ventre / à la gorge</b>, on utilise <b>« ont i »</b> + la partie du corps <b>à l’article défini</b> (la forme « -t / -en ») :</p>
<ul>
  <li><i>Jag har ont i <b>huvudet</b>.</i> — J’ai mal à la tête.</li>
  <li><i>Jag har ont i <b>magen</b>.</i> — J’ai mal au ventre.</li>
  <li><i>Jag har ont i <b>halsen</b>.</i> — J’ai mal à la gorge.</li>
  <li><i>Jag har ont i <b>knäet</b>.</i> — J’ai mal au genou.</li>
</ul>
<p>« Ont » = mal, et il ne change jamais. C’est LA structure à retenir pour tous les rendez-vous chez le médecin !</p>`
    },
    {
      title: '« Må bra / illa / dåligt » : se sentir bien / mal',
      html: `
<p>Le verbe <b>må</b> (aller, se sentir) + un adverbe :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Jag <b>mår bra</b>.</td><td>Je me sens bien / Ça va bien.</td></tr>
    <tr><td>Jag <b>mår illa</b>.</td><td>Je me sens mal.</td></tr>
    <tr><td>Jag <b>mår dåligt</b>.</td><td>Je vais mal (un peu plus fort que « illa »).</td></tr>
    <tr><td>Hur <b>mår du</b>?</td><td>Comment te sens-tu ?</td></tr>
  </tbody>
</table>
<p>« Illa » est un adverbe (mal), et il reste identique quel que soit le sujet. Attention : « illamående » (nausée) est un mot différent — « jag känner mig illamående » = j’ai la nausée.</p>`
    },
    {
      title: '« Vara sjuk / frisk » et « ha feber »',
      html: `
<p>Être malade ou en bonne santé :</p>
<ul>
  <li><i>Jag är <b>sjuk</b>.</i> — Je suis malade.</li>
  <li><i>Hon är <b>frisk</b>.</i> — Elle est en bonne santé.</li>
</ul>
<p>Pour la fièvre, on utilise <b>« ha feber »</b> (avoir de la fièvre) — sans article, comme en français :</p>
<ul>
  <li><i>Jag har <b>feber</b>.</i> — J’ai de la fièvre.</li>
</ul>
<p>Autres expressions : « jag har <b>hosta</b> » (j’ai la toux), « jag är <b>förkyld</b> » (j’ai un rhume), « jag har <b>huvudvärk</b> » (j’ai un mal de tête).</p>`
    },
    {
      title: 'Chez le médecin : phrases utiles',
      html: `
<p>Le vocabulaire pour l’urgence et le cabinet :</p>
<table class="vocab-table">
  <thead><tr><th>Suédois</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>Jag behöver en <b>läkare</b>.</td><td>J’ai besoin d’un médecin.</td></tr>
    <tr><td>Jag ska till <b>läkaren</b>.</td><td>Je vais chez le médecin.</td></tr>
    <tr><td>Jag måste <b>vila</b>.</td><td>Je dois me reposer.</td></tr>
    <tr><td>Jag köper <b>medicin</b> på <b>apoteket</b>.</td><td>J’achète des médicaments à la pharmacie.</td></tr>
    <tr><td>Behöver du ett <b>recept</b>?</td><td>Avez-vous besoin d’une ordonnance ?</td></tr>
  </tbody>
</table>
<p>« Läkaren » (le médecin, défini) dans « till läkaren » = chez le médecin. « Apoteket » = la pharmacie (défini), « på apoteket » = à la pharmacie.</p>`
    }
  ],

  exercises: [
    {
      id: 'm15-1', type: 'qcm',
      prompt: 'Jag har ___ i huvudet. (mal)',
      options: ['ont', 'sjuk', 'feber', 'bra'],
      answer: 0,
      speakText: 'Jag har ont i huvudet.',
      explain: '« Jag har ont i huvudet » = j’ai mal à la tête. « Ont i » + partie du corps définie.'
    },
    {
      id: 'm15-2', type: 'qcm',
      prompt: 'Jag har ___ (fièvre).',
      options: ['feber', 'förkylning', 'hosta', 'säng'],
      answer: 0,
      speakText: 'Jag har feber.',
      explain: '« Jag har feber » = j’ai de la fièvre (sans article). « Förkylning » = rhume, « hosta » = toux.'
    },
    {
      id: 'm15-3', type: 'qcm',
      prompt: 'Jag mår ___. (mal)',
      options: ['illa', 'bra', 'kanske', 'ont'],
      answer: 0,
      speakText: 'Jag mår illa.',
      explain: '« Må illa » = se sentir mal. « Må bra » = se sentir bien. « Ont » ne va pas avec « må ».'
    },
    {
      id: 'm15-4', type: 'qcm',
      prompt: 'Jag är ___. (malade)',
      options: ['sjuk', 'frisk', 'feber', 'ont'],
      answer: 0,
      speakText: 'Jag är sjuk.',
      explain: '« Vara sjuk » = être malade. « Vara frisk » = être en bonne santé (contraire !).'
    },
    {
      id: 'm15-5', type: 'qcm',
      prompt: 'Jag har ___ (mal de tête).',
      options: ['huvudvärk', 'feber', 'hosta', 'ont'],
      answer: 0,
      speakText: 'Jag har huvudvärk.',
      explain: '« Huvudvärk » = mal de tête (huvud = tête, värk = douleur). On peut aussi dire « jag har ont i huvudet ».'
    },
    {
      id: 'm15-6', type: 'qcm',
      prompt: 'Jag behöver en ___. (médecin)',
      options: ['läkare', 'apotek', 'biljett', 'säng'],
      answer: 0,
      speakText: 'Jag behöver en läkare.',
      explain: '« Jag behöver en läkare » = j’ai besoin d’un médecin. « Läkare » est un nom en-.'
    },
    {
      id: 'm15-7', type: 'qcm',
      prompt: 'Jag ska till ___. (chez le médecin)',
      options: ['läkaren', 'apoteket', 'hotellen', 'bussen'],
      answer: 0,
      speakText: 'Jag ska till läkaren.',
      explain: '« Till läkaren » = chez le médecin (forme définie). « Apoteket » = à la pharmacie.'
    },
    {
      id: 'm15-8', type: 'qcm',
      prompt: 'Jag har ont i ___. (le ventre)',
      options: ['magen', 'halsen', 'knäet', 'ryggen'],
      answer: 0,
      speakText: 'Jag har ont i magen.',
      explain: '« Mage » = ventre, défini : « magen ». « Halsen » = la gorge, « knäet » = le genou.'
    },
    {
      id: 'm15-9', type: 'match',
      prompt: 'Associe chaque partie du corps à sa traduction.',
      pairs: [
        ['huvud', 'tête'],
        ['näsa', 'nez'],
        ['mun', 'bouche'],
        ['öra', 'oreille'],
        ['arm', 'bras'],
        ['hand', 'main'],
        ['knä', 'genou'],
        ['fot', 'pied']
      ]
    },
    {
      id: 'm15-10', type: 'match',
      prompt: 'Associe chaque maladie / symptôme à sa traduction.',
      pairs: [
        ['feber', 'fièvre'],
        ['förkylning', 'rhume'],
        ['huvudvärk', 'mal de tête'],
        ['hosta', 'toux'],
        ['illamående', 'nausée / malaise'],
        ['allergi', 'allergie']
      ]
    },
    {
      id: 'm15-11', type: 'match',
      prompt: 'Associe chaque mot du monde médical à sa traduction.',
      pairs: [
        ['läkare', 'médecin'],
        ['apotek', 'pharmacie'],
        ['medicin', 'médicament'],
        ['recept', 'ordonnance'],
        ['säng', 'lit'],
        ['vila', 'repos']
      ]
    },
    {
      id: 'm15-12', type: 'match',
      prompt: 'Associe chaque phrase à sa traduction.',
      pairs: [
        ['Jag har ont i halsen.', 'J’ai mal à la gorge.'],
        ['Jag mår illa.', 'Je me sens mal.'],
        ['Jag är sjuk.', 'Je suis malade.'],
        ['Jag har feber.', 'J’ai de la fièvre.'],
        ['Jag behöver en läkare.', 'J’ai besoin d’un médecin.'],
        ['Jag måste vila.', 'Je dois me reposer.']
      ]
    },
    {
      id: 'm15-13', type: 'fill',
      prompt: 'Jag har ___ i magen. (mal)',
      word: 'ont',
      bank: ['ont', 'sjuk', 'feber', 'bra'],
      explain: '« Jag har ont i magen » = j’ai mal au ventre. « Ont » ne se conjugue pas.'
    },
    {
      id: 'm15-14', type: 'fill',
      prompt: 'Jag mår ___. (bien)',
      word: 'bra',
      bank: ['bra', 'illa', 'ont', 'då'],
      explain: '« Må bra » = se sentir bien. « Illa » = mal, « dåligt » = mal (plus fort).'
    },
    {
      id: 'm15-15', type: 'fill',
      prompt: 'Jag har ___. (fièvre)',
      word: 'feber',
      bank: ['feber', 'hosta', 'säng', 'ont'],
      explain: '« Jag har feber » = j’ai de la fièvre (ha + feber, sans article).'
    },
    {
      id: 'm15-16', type: 'fill',
      prompt: 'Jag är ___. (malade)',
      word: 'sjuk',
      bank: ['sjuk', 'frisk', 'feber', 'ont'],
      explain: '« Vara sjuk » = être malade. « Frisk » (en bonne santé) est le piège !'
    },
    {
      id: 'm15-17', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag har ont i huvudet.',
      options: [
        'J’ai mal à la tête.',
        'J’ai mal au ventre.',
        'Je suis en bonne santé.',
        'J’ai de la fièvre.'
      ],
      answer: 0,
      explain: '« Har ont i huvudet » = j’ai mal à la tête (huvud = tête).'
    },
    {
      id: 'm15-18', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag mår illa.',
      options: [
        'Je me sens mal.',
        'Je me sens bien.',
        'J’ai mal à la tête.',
        'Je suis content.'
      ],
      answer: 0,
      explain: '« Må illa » = se sentir mal. « Må bra » = se sentir bien.'
    },
    {
      id: 'm15-19', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag har feber.',
      options: [
        'J’ai de la fièvre.',
        'J’ai la toux.',
        'J’ai un rhume.',
        'J’ai besoin d’un médecin.'
      ],
      answer: 0,
      explain: '« Jag har feber » = j’ai de la fièvre.'
    },
    {
      id: 'm15-20', type: 'listen',
      prompt: 'Que dit la personne ?',
      sentence: 'Jag behöver en läkare.',
      options: [
        'J’ai besoin d’un médecin.',
        'Je vais à la pharmacie.',
        'J’ai un rendez-vous.',
        'Je dois me reposer.'
      ],
      answer: 0,
      explain: '« Jag behöver en läkare » = j’ai besoin d’un médecin (behöva = avoir besoin de).'
    },
    {
      id: 'm15-21', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'feber',
      explain: 'F-E-B-E-R : « feber » (fièvre).'
    },
    {
      id: 'm15-22', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'hosta',
      explain: 'H-O-S-T-A : « hosta » (toux).'
    },
    {
      id: 'm15-23', type: 'dictee',
      prompt: 'Écoute et écris le mot (5 lettres).',
      text: 'huvud',
      explain: 'H-U-V-U-D : « huvud » (tête). Attention aux deux « u ».'
    },
    {
      id: 'm15-24', type: 'translate',
      fr: 'J’ai mal à la tête.',
      answer: 'Jag har ont i huvudet.',
      accept: ['Jag har ont i huvudet.'],
      speakText: 'Jag har ont i huvudet.',
      explain: '« Har ont i » = avoir mal à + forme définie (huvudet = la tête).'
    },
    {
      id: 'm15-25', type: 'translate',
      fr: 'Je me sens mal.',
      answer: 'Jag mår illa.',
      accept: ['Jag mår illa.'],
      speakText: 'Jag mår illa.',
      explain: '« Må » = se sentir / aller, « illa » = mal (adverbe).'
    },
    {
      id: 'm15-26', type: 'translate',
      fr: 'J’ai de la fièvre.',
      answer: 'Jag har feber.',
      accept: ['Jag har feber.'],
      speakText: 'Jag har feber.',
      explain: '« Jag har feber » = j’ai de la fièvre (sans article).'
    },
    {
      id: 'm15-27', type: 'translate',
      fr: 'Je suis malade.',
      answer: 'Jag är sjuk.',
      accept: ['Jag är sjuk.'],
      speakText: 'Jag är sjuk.',
      explain: '« Vara sjuk » = être malade.'
    },
    {
      id: 'm15-28', type: 'translate',
      fr: 'J’ai besoin d’un médecin.',
      answer: 'Jag behöver en läkare.',
      accept: ['Jag behöver en läkare.'],
      speakText: 'Jag behöver en läkare.',
      explain: '« Behöva » = avoir besoin de, « en läkare » = un médecin.'
    }
  ]
};
