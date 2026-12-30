/* ============================================================
   Module 19 — Kroppen & hälsan  [Rivstart Kapitel 19]
   ============================================================ */
window.Module19 = {
  id: '19',
  title: 'Kroppen & hälsan',
  intro: 'Le corps humain, ses parties, et comment parler de sa santé : « Vad är det ? » (Qu’est-ce que c’est ?), « Jag har ont i huvudet » (j’ai mal à la tête). Ce module t’emmène chez le médecin (<b>läkare</b>) et à la pharmacie (<b>apotek</b>), avec en plus les stratégies essentielles pour se débrouiller quand on ne comprend pas : <b>upprepa, förstå, långsammare</b>…',

  vocab: [
    { sv: 'huvud', fr: 'tête (ett huvud)' },
    { sv: 'öga', fr: 'œil (ett öga, pluriel : ögon)' },
    { sv: 'öra', fr: 'oreille (en öra, pluriel : öron)' },
    { sv: 'näsa', fr: 'nez (en näsa, pluriel : näsor)' },
    { sv: 'mun', fr: 'bouche (en mun)' },
    { sv: 'tand', fr: 'dent (en tand, pluriel : tänder)' },
    { sv: 'hals', fr: 'gorge, cou (en hals)' },
    { sv: 'arm', fr: 'bras (en arm)' },
    { sv: 'hand', fr: 'main (en hand)' },
    { sv: 'finger', fr: 'doigt (en finger)' },
    { sv: 'ben', fr: 'jambe (ett ben, pluriel : ben)' },
    { sv: 'fot', fr: 'pied (en fot, pluriel : fötter)' },
    { sv: 'knä', fr: 'genou (ett knä)' },
    { sv: 'rygg', fr: 'dos (en rygg)' },
    { sv: 'mage', fr: 'ventre (en mage)' },
    { sv: 'axel', fr: 'épaule (en axel)' },
    { sv: 'ont', fr: 'mal, douloureux (ont, ont, ont)' },
    { sv: 'sjuk', fr: 'malade (sjuk, sjuka)' },
    { sv: 'förkyld', fr: 'en rhume (förkyld, förkylda)' },
    { sv: 'hosta', fr: 'toux (hostar, hostade)' },
    { sv: 'feber', fr: 'fièvre (en feber)' },
    { sv: 'halsont', fr: 'mal à la gorge (en halsont)' },
    { sv: 'medicin', fr: 'médicament (en medicin)' },
    { sv: 'läkare', fr: 'médecin (en läkare)' },
    { sv: 'sjuksköterska', fr: 'infirmière (en sjuksköterska)' },
    { sv: 'apotek', fr: 'pharmacie (ett apotek)' }
  ],

  grammar: [
    {
      title: 'Le corps : les genres (en / ett)',
      html: `
<p>La plupart des parties du corps sont des mots <b>en</b> : <i>en arm</i> (bras), <i>en hand</i> (main), <i>en fot</i> (pied), <i>en rygg</i> (dos), <i>en mage</i> (ventre), <i>en axel</i> (épaule), <i>en hals</i> (gorge), <i>en mun</i> (bouche), <i>en näsa</i> (nez), <i>en tand</i> (dent), <i>en finger</i> (doigt)…</p>
<p>Quelques mots en <b>ett</b> à connaître par cœur : <i>ett huvud</i> (tête), <i>ett öga</i> (œil), <i>ett öra</i> (oreille), <i>ett knä</i> (genou), <i>ett ben</i> (jambe — attention : <i>ben</i> = jambe, mais aussi « os » au pluriel !), <i>ett bröst</i> (poitrine).</p>
<p>Pluriels irréguliers à mémoriser : <i>öga → ögon</i> (yeux), <i>öra → öron</i> (oreilles), <i>tand → tänder</i> (dents), <i>fot → fötter</i> (pieds), <i>ben → ben</i> (jambes — identique !).</p>
<p>Exemples d’usage : <i>Jag har ont i <b>båda fötterna</b>.</i> (J’ai mal aux deux pieds.) / <i>Ringen sitter för tight på <b>fingret</b>.</i> (La bague est trop serrée au doigt.) Forme définie : <i>huvu<b>det</b>, ma<b>gen</b>, ry<b>ggen</b>, hals<b>en</b>, ben<b>en</b>, fot<b>erna</b>…</p>`
    },
    {
      title: '« ont » : deux constructions pour exprimer la douleur',
      html: `
<p>Pour dire « avoir mal », le suédois utilise <b>ont</b> (adjectif/invariable). Deux structures équivalentes :</p>
<ul>
  <li><b>Det gör ont i + lieu</b> : littéralement « cela fait mal à… » — <i>Det gör ont i huvudet.</i> (Ça fait mal à la tête.) / <i>Det gör ont i magen.</i> (Ça fait mal au ventre.)</li>
  <li><b>Jag har ont i + lieu</b> : littéralement « j’ai mal à… » — <i>Jag har ont i halsen.</i> (J’ai mal à la gorge.) / <i>Har du ont i ryggen?</i> (As-tu mal au dos ?)</li>
</ul>
<p>Le lieu est toujours à la forme définie : <i>huvu<b>det</b>, ma<b>gen</b>, ry<b>ggen</b>, hals<b>en</b>, ben<b>en</b>, fot<b>erna</b>.</i></p>
<p>À l’oral, les deux se disent librement : <i>Det gör ont i foten</i> = <i>Jag har ont i foten</i>. Et pour « ça va faire mal » : <i>Det gör ont nu.</i> Question typique du médecin : <b>Var gör det ont?</b> (Où est-ce que ça fait mal ?)</p>`
    },
    {
      title: 'Décrire ses symptômes',
      html: `
<p>Les phrases clés pour décrire son état :</p>
<ul>
  <li><b>Jag är sjuk.</b> (Je suis malade.) / <b>Jag har förkyld.</b> (J’ai un rhume — littéralement « j’ai un enrhumé » !)</li>
  <li><b>Jag har feber.</b> (J’ai de la fièvre.) / <b>Jag hostar.</b> (Je tousse — verbe !)</li>
  <li><b>Jag har ont i halsen.</b> (J’ai mal à la gorge.) / <b>Min hals gör ont.</b> (Ma gorge fait mal.)</li>
  <li><b>Jag mår inte bra.</b> (Je ne me sens pas bien.) / <b>Jag mår mycket dåligt.</b> (Je me sens très mal.)</li>
</ul>
<p>Le verbe <b> må</b> (mår, mådde, mått) = se se sentir : <i>Hur mår du?</i> (Comment vas-tu ?) — <i>Jag mår bättre nu.</i> (Je vais mieux maintenant.)</p>
<p>Durée et fréquence : <i>Jag har ont i ryggen <b>sedan igår</b>.</i> (J’ai mal au dos depuis hier.) / <i>Det gör ont <b>ibland</b>.</i> (Ça me fait mal de temps en temps.) / <i>Det bränner i halsen.</i> (Ça me brûle la gorge.)</p>
<p>Remarque culturelle : en Suède, on peut acheter beaucoup de médicaments en <b>apotek</b> sans ordonnance. Pour les médicaments plus forts, il faut un <b>recept</b> (ordonnance) du <b>läkare</b>.</p>`
    },
    {
      title: 'Chez le médecin et à l’apotek',
      html: `
<p>Petit dialogue type au cabinet médical :</p>
<p>— <b>Vad är det?</b> (Qu’est-ce que c’est ?) / <b>Vad gör ont?</b> (Qu’est-ce qui fait mal ?)<br>
— <b>Jag har ont i halsen och feber.</b> (J’ai mal à la gorge et de la fièvre.)<br>
— <b>Öppna munnen och säg « ah » !</b> (Ouvre la bouche et dis « ah » !)<br>
— <b>Det är en förkylning.</b> (C’est un rhume.)</p>
<p>Les conseils du médecin ou du pharmacien :</p>
<ul>
  <li><b>Ta den här medicinen.</b> (Prends ce médicament.) — impératif de « ta » (prendre) !</li>
  <li><b>Vila och drick te.</b> (Repose-toi et bois du thé.)</li>
  <li><b>Rör dig inte så mycket.</b> (Ne bouge pas trop.)</li>
  <li><b>Du måste vila några dagar.</b> (Tu dois te reposer quelques jours.)</li>
  <li><b>Det går över.</b> (Ça va passer.) / <b>Om en vecka är du frisk.</b> (Dans une semaine, tu seras guéri.)</li>
</ul>
<p>Mots utiles : <i>recept</i> (ordonnance), <i>dos</i> (dose), <i>tablett</i> (comprimé), <i>hostmedicin</i> (sirop contre la toux), <i>febersänkande</i> (anti-fièvre). À l’apotek : <i> Jag letar efter hostmedicin.</i> (Je cherche du sirop contre la toux.)</p>`
    },
    {
      title: 'Stratégies de conversation : ne jamais paniquer',
      html: `
<p>Le suédois est une langue où l’on t’invite à demander répéter — personne ne se vexe ! Les phrases à avoir en réserve :</p>
<ul>
  <li><b>Förlåt, kan du upprepa?</b> (Pardon, tu peux répéter ?) / <b>En gång till, tack!</b> (Une fois de plus, merci !)</li>
  <li><b>Jag förstår inte.</b> (Je ne comprends pas.) / <b>Jag förstår inte vad du menar.</b> (Je ne comprends pas ce que tu veux dire.)</li>
  <li><b>Kan du prata långsammare?</b> (Tu peux parler plus lentement ?) / <b>Långsammare, tack!</b> (Plus lentement, merci !)</li>
  <li><b>Vad betyder « … »?</b> (Que signifie « … » ?) / <i>Hur säger man « … » på svenska?</i> (Comment dit-on « … » en suédois ?)</li>
</ul>
<p>Deux verbes essentiels à connaître : <b>förstå</b> (comprendre — förstår, förstod, förstått) et <b>veta</b> (savoir) — <i>Jag vet inte.</i> (Je ne sais pas.)</p>
<p>Astuce : les Suédois parlent souvent un excellent anglais. Commence en suédois, et si ça bloque : <i>Talar du engelska?</i> (Tu parles anglais ?)</p>`
    },
    {
      title: 'L’impératif : Ta! Vila! Drick!',
      html: `
<p>L’impératif suédois = la base verbale (le infinitif sans « att »), sans sujet exprimé :</p>
<table class="vocab-table">
  <thead><tr><th>Infinitif</th><th>Impératif</th><th>Français</th></tr></thead>
  <tbody>
    <tr><td>ta</td><td><b>Ta!</b></td><td>Prends !</td></tr>
    <tr><td>vila</td><td><b>Vila!</b></td><td>Repose-toi !</td></tr>
    <tr><td>dricka</td><td><b>Drick!</b></td><td>Bois !</td></tr>
    <tr><td>sitta</td><td><b>Sitt!</b> / <b>Sitt stilla!</b></td><td>Assieds-toi ! / Reste tranquille !</td></tr>
    <tr><td>vara</td><td><b>Var försiktig!</b></td><td>Fais attention !</td></tr>
  </tbody>
</table>
<p>Négatif : <b>rör dig inte!</b> (ne bouge pas !), <b>ta det lugnt!</b> (ne te prends pas la tête !). Et pour adoucir : <i>Ta <b>bara</b> den här medicinen.</i> (Prends simplement ce médicament.)</p>
<p>À l’apotek, le pharmacien te dira : <i>Tag en tablett tre gånger om dagen.</i> (Prenez un comprimé trois fois par jour.) — l’impératif de « ta ».</p>`
    }
  ],
  exercises: [
    {
      id: 'm19-1', type: 'qcm',
      prompt: 'Comment dit-on « J’ai mal aux dents » ?',
      options: ['Jag har tandvärk i mun.', 'Jag har ont i tänderna.', 'Tänderna gör ont mig.', 'Jag är tand.'],
      answer: 1,
      explain: '« Jag har ont i tänderna » ( forme définie du pluriel : tänder + -na ) ou « Jag har tandvärk » — les deux se disent !'
    },
    {
      id: 'm19-2', type: 'qcm',
      prompt: 'Complète : « Det gör ont ___ halsen. »',
      options: ['på', 'till', 'i', 'med'],
      answer: 2,
      explain: '« göra ont i + lieu » : « Det gör ont i halsen » (ça fait mal à la gorge). La préposition est toujours « i » (dans).'
    },
    {
      id: 'm19-3', type: 'qcm',
      prompt: 'Quelle partie du corps est un mot en « ett » ?',
      options: ['ett knä', 'en knä', 'en fot', 'en hand'],
      answer: 0,
      explain: '« ett knä » (genou) — comme « ett huvud », « ett öga », « ett öra », « ett ben ». Mais « en fot », « en hand » et « en arm » sont des en-ord.'
    },
    {
      id: 'm19-4', type: 'qcm',
      prompt: 'Comment dit-on « J’ai un rhume » ?',
      options: ['Jag är sjuk i halsen.', 'Jag har hosta.', 'Jag är förkylning.', 'Jag är förkyld.'],
      answer: 3,
      explain: '« Jag är förkyld » (littéralement : je suis enrhumé). On peut aussi dire « Jag har en förkylning » (avec le nom : en förkylning).'
    },
    {
      id: 'm19-5', type: 'qcm',
      prompt: 'Complète : « Jag måste vila ___ dagar. »',
      options: ['ngågon', 'något', 'några', 'någon'],
      answer: 2,
      explain: '« dagar » est au pluriel → « några » (quelques). « Någon » (une ou un) et « något » (du, un peu) sont singulier.'
    },
    {
      id: 'm19-6', type: 'qcm',
      prompt: 'Comment demande-t-on poliment à quelqu’un de répéter ?',
      options: ['Gör om!', 'Kan du upprepa, tack?', 'Säg igen!', 'Repetera!'],
      answer: 1,
      explain: '« Kan du upprepa, tack ? » Attention : « repetera » est un faux ami — il signifie « répéter (un spectacle, une leçon) », pas « répéter une phrase » !'
    },
    {
      id: 'm19-7', type: 'qcm',
      prompt: 'Que signifie « Jag förstår inte » ?',
      options: ['Je ne comprends pas.', 'Je ne sais pas.', 'Je ne veux pas.', 'Je ne peux pas.'],
      answer: 0,
      explain: '« förstå » = comprendre. Pour « je ne sais pas », c’est « Jag vet inte » (verbe veta).'
    },
    {
      id: 'm19-8', type: 'qcm',
      prompt: 'Complète l’impératif : « ___ stilla ! » (Reste tranquille !)',
      options: ['Sitta', 'Ta', 'Drick', 'Var'],
      answer: 3,
      explain: '« Var stilla ! » — impératif de « vara » (être). « Sitt stilla » (avec sitt, de sitta) existe aussi : « Assis-toi, ne bouge pas ! »'
    },
    {
      id: 'm19-9', type: 'match',
      prompt: 'Relie chaque partie du corps à son équivalent français.',
      pairs: [
        ['huvud', 'tête'],
        ['hand', 'main'],
        ['fot', 'pied'],
        ['knä', 'genou'],
        ['mage', 'ventre'],
        ['rygg', 'dos']
      ]
    },
    {
      id: 'm19-10', type: 'match',
      prompt: 'Relie chaque symptôme à son équivalent français.',
      pairs: [
        ['sjuk', 'malade'],
        ['förkyld', 'en rhume'],
        ['feber', 'de la fièvre'],
        ['hosta', 'la toux'],
        ['halsont', 'du mal à la gorge'],
        ['ont', 'mal (douloureux)']
      ]
    },
    {
      id: 'm19-11', type: 'match',
      prompt: 'Relie chaque mot de santé à son équivalent français.',
      pairs: [
        ['läkare', 'médecin'],
        ['apotek', 'pharmacie'],
        ['sjuksköterska', 'infirmière'],
        ['medicin', 'médicament'],
        ['mun', 'bouche'],
        ['öga', 'œil']
      ]
    },
    {
      id: 'm19-12', type: 'match',
      prompt: 'Relie chaque stratégie de conversation à sa traduction.',
      pairs: [
        ['förlåt', 'pardon'],
        ['upprepa', 'répéter'],
        ['förstå', 'comprendre'],
        ['långsammare', 'plus lentement'],
        ['vila', 'se reposer'],
        ['ta', 'prendre']
      ]
    },
    {
      id: 'm19-13', type: 'fill',
      prompt: 'Complète : « Jag har ont ___ huvudet. »',
      word: 'i',
      bank: ['i', 'på', 'till', 'av'],
      explain: '« ha ont i + lieu » (avoir mal à…) : « Jag har ont i huvudet ». La préposition est toujours « i ».'
    },
    {
      id: 'm19-14', type: 'fill',
      prompt: 'Complète : « ___ gör ont i magen. » (Ça fait mal au ventre.)',
      word: 'Det',
      bank: ['Det', 'De', 'Det är', 'Dem'],
      explain: '« Det gör ont i… » — sujet impersonnel « det ». Variante : « Jag har ont i magen » (avec « ha »).'
    },
    {
      id: 'm19-15', type: 'fill',
      prompt: 'Complète : « Jag är ___ nu, jag stannar hemma. »',
      word: 'sjuk',
      bank: ['sjuk', 'frisk', 'lugn', 'kall'],
      explain: '« sjuk » = malade. « Frisk » = guéri (le contraire !), « lugn » = calme, « kall » = froid.'
    },
    {
      id: 'm19-16', type: 'fill',
      prompt: 'Complète : « Kan du prata ___ ? Jag förstår inte. »',
      word: 'långsammare',
      bank: ['långsammare', 'mycket', 'fortare', 'helt'],
      explain: '« långsammare » = plus lentement (comparatif de « långsam »). Pour dire « plus vite », on dit « snabbare ».'
    },
    {
      id: 'm19-17', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Jag har ont i halsen och feber.',
      options: [
        'Jag har ont i halsen och feber.',
        'Jag har ont i magen och feber.',
        'Jag har ont i halsen och hosta.',
        'Jag har hosta och feber.'
      ],
      answer: 0,
      explain: '« Jag har ont i halsen och feber » (j’ai mal à la gorge et de la fièvre). « halsen » = la gorge (forme définie).'
    },
    {
      id: 'm19-18', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Ta den här medicinen två gånger om dagen.',
      options: [
        'Ta den där medicinen två gånger om dagen.',
        'Ta den här medicinen en gång om dagen.',
        'Ta den här medicinen två gånger om dagen.',
        'Ta den här medicinen tre gånger om dagen.'
      ],
      answer: 2,
      explain: '« Ta den här medicinen två gånger om dagen » (prends ce médicament deux fois par jour). « två » = deux, « en » = un, « tre » = trois.'
    },
    {
      id: 'm19-19', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Kan du prata långsammare, tack?',
      options: [
        'Kan du tala högre, tack?',
        'Kan du prata långsammare, tack?',
        'Kan du upprepa, tack?',
        'Kan du prata snabbare, tack?'
      ],
      answer: 1,
      explain: '« Kan du prata långsammare, tack ? » (peux-tu parler plus lentement, s’il te plaît ?) — la phrase magique pour les débutants !'
    },
    {
      id: 'm19-20', type: 'listen',
      prompt: 'Écoute et choisis la phrase entendue.',
      sentence: 'Hon är sjuk och stannar hemma i dag.',
      options: [
        'Han är sjuk och stannar hemma i dag.',
        'Hon är trött och stannar hemma i dag.',
        'Hon är sjuk och går till jobbet i dag.',
        'Hon är sjuk och stannar hemma i dag.'
      ],
      answer: 3,
      explain: '« Hon är sjuk och stannar hemma i dag » (elle est malade et reste chez elle aujourd’hui). « hon » = elle, « han » = il.'
    },
    {
      id: 'm19-21', type: 'dictee',
      prompt: 'Écoute et écris le mot : « sjuksköterska » (13 lettres).',
      text: 'sjuksköterska',
      explain: 'SJUK-SKÖ-TERS-KA — « sjuksköterska » (infirmière). Mot composé : sjuk (malade) + sköterska. « sj » se prononce « ch », « ö » comme le « eu » français.'
    },
    {
      id: 'm19-22', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Jag har förkyld och hostar. » (5 mots)',
      text: 'Jag har förkyld och hostar.',
      accept: ['Jag har forkyld och hostar.'],
      explain: '« Jag har förkyld och hostar » (j’ai un rhume et je tousse). « förkyld » : för- + kyld ; « hosta » = toux (verbe : hostar).'
    },
    {
      id: 'm19-23', type: 'dictee',
      prompt: 'Écoute et écris la phrase : « Vila några dagar och drick te. » (6 mots)',
      text: 'Vila några dagar och drick te.',
      accept: ['Vila nagra dagar och drick te.'],
      explain: '« Vila några dagar och drick te » (repose-toi quelques jours et bois du thé). Deux impératifs : vila + drick.'
    },
    {
      id: 'm19-24', type: 'translate',
      fr: 'J’ai mal à la tête.',
      answer: 'Jag har ont i huvudet.',
      accept: ['Jag har huvudvärk.', 'Jag har ont i huvudet'],
      speakText: 'Jag har ont i huvudet.',
      explain: 'Deux versions : « Jag har ont i huvudet » (j’ai mal à la tête) ou « Jag har huvudvärk » (j’ai mal de tête). Les deux sont correctes !'
    },
    {
      id: 'm19-25', type: 'translate',
      fr: 'Peux-tu parler plus lentement ?',
      answer: 'Kan du prata långsammare?',
      accept: ['Kan du prata langammare', 'Kan du tala långsammare?'],
      speakText: 'Kan du prata långsammare?',
      explain: '« Kan du + infinitif » = question polie. « långsammare » = plus lentement. Ajoute « tack » pour être encore plus poli !'
    },
    {
      id: 'm19-26', type: 'translate',
      fr: 'Elle est malade et reste chez elle.',
      answer: 'Hon är sjuk och stannar hemma.',
      accept: ['Hon är sjuk och stannar hemma', 'Hon är sjuk och stannar hemma.'],
      speakText: 'Hon är sjuk och stannar hemma.',
      explain: '« stanna hemma » = rester chez soi (expression figée). « hon » = elle, « han » = il.'
    },
    {
      id: 'm19-27', type: 'translate',
      fr: 'Prends ce médicament et repose-toi.',
      answer: 'Ta den här medicinen och vila.',
      accept: ['Ta den här medicinen och vila', 'Ta medicinen och vila.'],
      speakText: 'Ta den här medicinen och vila.',
      explain: 'Deux impératifs : « Ta » (prends, de ta) et « vila » (repose-toi). « den här » = celui-ci (proche).'
    }
  ]
};
