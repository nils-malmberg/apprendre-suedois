/* ============================================================
   Module 2 — Noms & articles : en/ett, défini/indéfini, pluriels
   ============================================================ */
window.Module02 = {
  id: '2',
  title: 'Noms & articles',
  intro: 'Chaque nom suédois a un « genre » (en ou ett) et un système de défini/indéfini unique : le « le/la » est collé au mot. C’est LE module à bien digérer — tout le reste repose dessus.',

  vocab: [
    { sv: 'en bok', fr: 'un livre' },
    { sv: 'en stol', fr: 'une chaise' },
    { sv: 'ett hus', fr: 'une maison' },
    { sv: 'ett fönster', fr: 'une fenêtre' },
    { sv: 'ett bord', fr: 'une table' },
    { sv: 'ett barn', fr: 'un enfant' },
    { sv: 'en dörr', fr: 'une porte' },
    { sv: 'ett rum', fr: 'une pièce / une chambre' },
    { sv: 'ett kök', fr: 'une cuisine' },
    { sv: 'en gata', fr: 'une rue' },
    { sv: 'en klocka', fr: 'une horloge / une montre' },
    { sv: 'en bil', fr: 'une voiture' },
    { sv: 'en katt', fr: 'un chat' },
    { sv: 'en hund', fr: 'un chien' },
    { sv: 'en flicka', fr: 'une fille' },
    { sv: 'en pojke', fr: 'un garçon' },
    { sv: 'en vän', fr: 'un ami / une amie' },
    { sv: 'en stad', fr: 'une ville' },
    { sv: 'en skola', fr: 'une école' },
    { sv: 'en butik', fr: 'un magasin' },
    { sv: 'ett kaffe', fr: 'un café' },
    { sv: 'en te', fr: 'un thé (une tasse de thé)' },
    { sv: 'stor', fr: 'grand / grande' },
    { sv: 'ny', fr: 'neuf / nouvelle' },
    { sv: 'grön', fr: 'vert / verte' },
    { sv: 'svart', fr: 'noir / noire' }
  ],

  grammar: [
    {
      title: 'Les deux genres : en et ett',
      html: `
<p>En suédois, il n’y a pas de masculin/féminin comme en français, mais deux genres grammaticaux :</p>
<ul>
  <li><b>en</b> (commun) : <i>en bok</i> (un livre), <i>en katt</i> (un chat), <i>en flicka</i> (une fille)</li>
  <li><b>ett</b> (neutre) : <i>ett hus</i> (une maison), <i>ett barn</i> (un enfant), <i>ett fönster</i> (une fenêtre)</li>
</ul>
<p><b>Le genre se retient mot par mot</b> (il n’existe pas de règle 100 % fiable). Indice utile : beaucoup de mots qui finissent par <b>-e</b>, <b>-er</b> ou <b>-um</b> sont <i>ett</i> (<i>ett fönster, ett badrum, ett kaffe</i>) — mais il y a des exceptions partout (<i>ett hus, ett barn</i>), le genre se retient mot par mot. Apprends toujours le nom <b>avec son article</b> : « en katt », jamais juste « katt ».</p>`
    },
    {
      title: 'L’indéfini : « un / une »',
      html: `
<p>C’est simple : on pose <b>en</b> ou <b>ett</b> devant le nom.</p>
<ul>
  <li><i>Jag har <b>en</b> katt.</i> — J’ai un chat.</li>
  <li><i>Där bor <b>ett</b> barn.</i> — Il y a un enfant là.</li>
</ul>
<p>Avec un nombre, l’article disparaît : <i>jag har två katter</i> (j’ai deux chats), <i>tre barn</i> (trois enfants).</p>`
    },
    {
      title: 'Le défini : « le / la / l’ »… collé au mot !',
      html: `
<p>Grande surprise pour un francophone : le suédois ne met presque jamais un mot « le/la » devant le nom. <b>Le défini est un suffixe</b> ajouté au nom :</p>
<table class="vocab-table">
  <thead><tr><th>Indéfini</th><th>Défini</th><th>Forme</th></tr></thead>
  <tbody>
    <tr><td>en bok (un livre)</td><td><b>boken</b> (le livre)</td><td>+ <b>-en</b></td></tr>
    <tr><td>ett hus (une maison)</td><td><b>huset</b> (la maison)</td><td>+ <b>-et</b></td></tr>
    <tr><td>en flicka (une fille)</td><td><b>flickan</b> (la fille)</td><td>+ <b>-en</b> (→ -an après consonne)</td></tr>
    <tr><td>ett barn (un enfant)</td><td><b>barnet</b> (l’enfant)</td><td>+ <b>-et</b></td></tr>
  </tbody>
</table>
<p>Exemples : <i><b>Katten</b> sover på stolen.</i> (Le chat dort sur la chaise.) · <i><b>Huset</b> är stort.</i> (La maison est grande.)</p>`
    },
    {
      title: 'Les pluriels',
      html: `
<p>Deux grandes familles :</p>
<ul>
  <li><b>Mots en-</b> : plusieurs pluriels possibles (<b>-or, -er, -a</b> ou rien), souvent avec modification de la voyelle :
      <i>en bok → böcker</i>, <i>en katt → katter</i>, <i>en flicka → flickor</i>, <i>en bil → bilar</i>.</li>
  <li><b>Mots ett-</b> : souvent <b>invariables</b> : <i>ett hus → hus</i>, <i>ett fönster → fönster</i>, <i>ett barn → barn</i> (certains prennent <b>-en</b> : <i>ett hand → handen</i>).</li>
</ul>
<p>Le pluriel défini ajoute <b>-na</b> (ou <b>-n / -et</b> selon le mot) : <i>böckerna</i> (les livres), <i>flickorna</i> (les filles), <i>husen</i> (les maisons).</p>
<p>Ne panique pas : tu n’as pas besoin de tous les pluriels pour te débrouiller au quotidien. Commence par les mots du module.</p>`
    }
  ],

  exercises: [
    {
      id: 'm2-1', type: 'qcm',
      prompt: 'Quel article prend <i>katt</i> (chat) ?',
      options: ['en', 'ett'],
      answer: 0,
      speakText: 'en katt',
      explain: '« En katt » = un chat. Retiens : EN.'
    },
    {
      id: 'm2-2', type: 'qcm',
      prompt: 'Quel article prend <i>hus</i> (maison) ?',
      options: ['en', 'ett'],
      answer: 1,
      speakText: 'ett hus',
      explain: '« Ett hus » = une maison. Retiens : ETT.'
    },
    {
      id: 'm2-3', type: 'qcm',
      prompt: 'Quel article prend <i>fönster</i> (fenêtre) ?',
      options: ['en', 'ett'],
      answer: 1,
      speakText: 'ett fönster',
      explain: '« Ett fönster ». Les mots en -e/-er/-um sont souvent ett.'
    },
    {
      id: 'm2-4', type: 'qcm',
      prompt: 'Quelle est la forme DÉFINIE de <i>en bok</i> ?',
      options: ['bocken', 'boken', 'boket', 'böckerna'],
      answer: 1,
      explain: 'Mots en- : défini = mot + -en → « boken » (le livre).'
    },
    {
      id: 'm2-5', type: 'qcm',
      prompt: 'Quelle est la forme DÉFINIE de <i>ett hus</i> ?',
      options: ['huset', 'husen', 'husan', 'husit'],
      answer: 0,
      explain: 'Mots ett- : défini = mot + -et → « huset » (la maison).'
    },
    {
      id: 'm2-6', type: 'qcm',
      prompt: 'Quelle est la forme DÉFINIE de <i>en flicka</i> (une fille) ?',
      options: ['flickan', 'flicken', 'flicket', 'flickorna'],
      answer: 0,
      explain: 'Après consonne, -en devient -an : « flickan ».'
    },
    {
      id: 'm2-7', type: 'qcm',
      prompt: 'Quel est le pluriel de <i>en stol</i> (une chaise) ?',
      options: ['stolerna', 'stolar', 'stolarna', 'stolen'],
      answer: 1,
      explain: 'Mots en- : pluriel -or → « stolar ».'
    },
    {
      id: 'm2-8', type: 'qcm',
      prompt: 'Quel est le pluriel de <i>ett barn</i> (un enfant) ?',
      options: ['barnen', 'barna', 'barn', 'barnor'],
      answer: 2,
      explain: 'Beaucoup de mots ett- sont invariables : « barn » reste « barn ».'
    },
    {
      id: 'm2-9', type: 'qcm',
      prompt: 'Quel est le pluriel de <i>en bok</i> (un livre) ?',
      options: ['bokar', 'böcker', 'böckerna', 'böckor'],
      answer: 1,
      explain: 'Pluriel -er avec modification de voyelle : a → ö. « Böcker ».'
    },
    {
      id: 'm2-10', type: 'match',
      prompt: 'Associe chaque mot à son article (en ou ett).',
      pairs: [['bok', 'en bok'], ['hus', 'ett hus'], ['katt', 'en katt'], ['fönster', 'ett fönster'], ['barn', 'ett barn'], ['gata', 'en gata']]
    },
    {
      id: 'm2-11', type: 'match',
      prompt: 'Associe chaque indéfini à son défini.',
      pairs: [['en bok', 'boken'], ['ett hus', 'huset'], ['en katt', 'katten'], ['ett barn', 'barnet'], ['en flicka', 'flickan']]
    },
    {
      id: 'm2-12', type: 'fill',
      prompt: 'Jag har ___ katt. (un / une)',
      word: 'en',
      bank: ['en', 'ett', 'den', 'det'],
      explain: '« En katt » — le chat est un mot « en ».'
    },
    {
      id: 'm2-13', type: 'fill',
      prompt: 'Vi har ___ hus i stan. (un / une)',
      word: 'ett',
      bank: ['en', 'ett', 'den', 'det'],
      explain: '« Ett hus » — la maison est un mot « ett ».'
    },
    {
      id: 'm2-14', type: 'fill',
      prompt: '___ katten sover. (Le chat)',
      word: 'Katten',
      bank: ['Katten', 'En katt', 'Katt', 'Kattern'],
      explain: '« Le chat » = défini = katten (sans article devant).'
    },
    {
      id: 'm2-15', type: 'fill',
      prompt: '___ huset är stort. (La maison)',
      word: 'Huset',
      bank: ['Huset', 'En hus', 'Hus', 'Ett hus'],
      explain: '« La maison » = huset.'
    },
    {
      id: 'm2-16', type: 'listen',
      prompt: 'Quelle phrase entends-tu ?',
      sentence: 'Katten sitter på stolen.',
      options: ['Le chat dort sur la table.', 'Le chat est assis sur la chaise.', 'La chatte est assise sur la chaise.', 'Le chat est sous la table.'],
      answer: 1,
      explain: '« Katten sitter på stolen » = le chat est assis sur la chaise (sitta = s’asseoir, på = sur).'
    },
    {
      id: 'm2-17', type: 'listen',
      prompt: 'Que voit-on ?',
      sentence: 'Det är ett stort hus.',
      options: ['C’est une grande maison.', 'C’est une grande ville.', 'C’est une petite maison.', 'C’est une grande table.'],
      answer: 0,
      explain: '« Det är ett stort hus » = c’est une grande maison.'
    },
    {
      id: 'm2-18', type: 'dictee',
      prompt: 'Écoute et écris le mot (3 lettres).',
      text: 'hus',
      explain: 'H-U-S : « hus » (maison).'
    },
    {
      id: 'm2-19', type: 'dictee',
      prompt: 'Écoute et écris le mot (3 lettres).',
      text: 'bok',
      explain: 'B-O-K : « bok » (livre).'
    },
    {
      id: 'm2-20', type: 'dictee',
      prompt: 'Écoute et écris le mot défini (6 lettres).',
      text: 'boken',
      explain: 'B-O-K-E-N : « le livre ».'
    },
    {
      id: 'm2-21', type: 'translate',
      fr: 'un chat',
      answer: 'en katt',
      accept: ['en katt'],
      explain: 'Indéfini : en + katt.'
    },
    {
      id: 'm2-22', type: 'translate',
      fr: 'le chat',
      answer: 'katten',
      accept: ['katten'],
      explain: 'Défini : katten (suffixe -en, pas de mot « le »).'
    },
    {
      id: 'm2-23', type: 'translate',
      fr: 'une maison',
      answer: 'ett hus',
      accept: ['ett hus'],
      explain: '« Ett hus ».'
    },
    {
      id: 'm2-24', type: 'translate',
      fr: 'la maison',
      answer: 'huset',
      accept: ['huset'],
      explain: '« Huset » = hus + -et.'
    }
  ]
};
