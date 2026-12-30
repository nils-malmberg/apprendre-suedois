# Lära dig svenska — Apprendre le suédois

Site web interactif pour apprendre le suédois **de zéro (A0) à A2/B1**, destiné aux **locuteurs français**, en autodidacte.

Toutes les explications sont en français. Site statique : HTML + CSS + JavaScript vanilla, **aucun build**, **100 % autonome et hors ligne** — il s'ouvre directement en local (`file://`), sans serveur ni connexion internet.

> **Base pédagogique** : contenu **original** (explications et exercices écrits pour ce site), construit selon la progression de la méthode ***Rivstart A1+A2*** (Paula Levy Scherrer & Karl Lindemalm, Natur & Kultur) : même déroulé pédagogique, mêmes points de grammaire, même vocabulaire de référence. Aucun texte, dialogue ou phrase d'exercice du livre n'est reproduit.

## Lancer le site

Ouvre simplement `index.html` dans un navigateur — c'est tout. Le site ne fait aucun appel réseau : manifeste audio, données et MP3 sont des fichiers locaux chargés par `<script>`.

Tu peux aussi (par confort) servir le dossier en local :

```bash
cd suedois
python3 -m http.server 8000
# → http://localhost:8000
```

Le dossier `data/` (matériel de référence Rivstart : PDF et audio sous droits d'auteur) est **exclu de git** par `.gitignore` et ne fait pas partie du site.

## Ce qu'il y a dedans

- **21 modules** progressifs (A0 → A2/B1), suivant la progression Rivstart A1+A2 : **M00** = prononciation (les sons du suédois), puis **M01–M20** = les chapitres 1 à 20 : salutations & présentation, « Hur mår du ? », nombres & routine, le futur avec « ska », nöje & hobbies, la famille, à table !, le passé (har + supinum), transports, « Sverige i korthet », les Suédois & leurs vanor, « Vad gillar du ? », hemma/ute & resor, discours rapporté & météo, « Alla, några, ingen & sin », skolan & studierna, boende & comparaisons, jobb & arbetsliv, « Kroppen & hälsan » et « Nyheter & media » (A2/B1).
- Chaque module : **vocabulaire** (20–35 mots avec traduction), **points de grammaire expliqués en français**, **27 exercices** (M00 : 20 exercices de prononciation).
- **6 types d'exercices** : QCM, mot manquant (avec banque de mots), association, dictée, compréhension orale, traduction FR → SV.
- **Prononciation** : MP3 générés (voix suédoise edge-tts) avec repli automatique sur la synthèse vocale du navigateur (Web Speech API, `sv-SE`) si le MP3 est absent. Boutons 🔊 sur le vocabulaire, les questions audio et les dictées, bouton « lent » (vitesse ×0,65). Compatible iPhone / iOS Safari (lecture démarrée directement dans le geste utilisateur).
- **Cartes mémoire** : « je savais / je revois », avec révisions globales aléatoires.
- **Tableau de bord** : progression et scores par module, sauvegardés dans `localStorage` (clé `suedois-progress-v2`).
- **Navigation clavier** et mise en page **responsive** (mobile / desktop).
- **Mode sombre** : bascule dans la barre de titre, mémorisée (`localStorage`), respecte `prefers-color-scheme` par défaut, sans flash au chargement.

## Structure

```
index.html              page unique (SPA, routage par hash)
css/style.css           styles
js/data/module00.js … module20.js   contenu des 21 modules
js/app.js               routeur, enregistrement des modules, revue, tableau de bord
js/quiz.js              moteur des 6 types d'exercices
js/flashcards.js        cartes mémoire
js/progress.js          progression (localStorage)
js/audio.js             lecture MP3 → TTS sv-SE
audio/mots/*.mp3        prononciation (générée par tools/generate_audio.py)
audio/manifest.js       window.AUDIO_MANIFEST — liste des MP3 (mode local file://)
audio/manifest.json     idem en JSON (usage serveur HTTP, optionnel)
tools/generate_audio.py script de génération des MP3
tools/gen_manifest.py   régénère manifest.json + manifest.js (liste des slugs)
tools/check_js.py       vérification d'équilibrage des fichiers JS
data/                   matériel Rivstart (sous droits) — ignoré par git, hors site
```

## Audio

Les MP3 de `audio/mots/` sont nommés selon une règle de slug (accents retirés, `ä/å → a`, `ö → o`, non-alphanumérique → tiret) — identique à celle de `AudioPlay.slugOf()` dans `js/audio.js`. Deux homophones portent un suffixe `-2` (défini de façon identique dans `tools/generate_audio.py` et `js/audio.js`) : `ar-2.mp3` = « år » et `har-2.mp3` = « här ».

Le site sait quels mots ont un MP3 grâce à `audio/manifest.js` (`window.AUDIO_MANIFEST`, chargé par `<script>` — compatible `file://`). Régénérer ce fichier (et le JSON jumeau) par `python3 tools/gen_manifest.py` après toute génération d'audio.

Régénérer / compléter l'audio :

```bash
/home/nils/miniforge3/bin/pip3 install edge-tts gTTS
/home/nils/miniforge3/bin/python3 tools/generate_audio.py          # MP3 manquants
/home/nils/miniforge3/bin/python3 tools/generate_audio.py --force  # tout régénérer
/home/nils/miniforge3/bin/python3 tools/generate_audio.py --check  # liste des manquants
```

Voix essayées : `sv-SE-Sofie3Neural`, `sv-SE-SofiaNeural`, `sv-SE-Gert3Neural` (edge-tts), secours `gTTS (sv)`. Si un MP3 manque, le site bascule automatiquement sur le TTS du navigateur.

## Développement

- Les fichiers de données suivent ce schéma : `window.ModuleNN = { id, title, intro, vocab: [{sv, fr}], grammar: [{title, html}], exercises: [{id, type, …}] }`.
- `app.js` construit le registre `MODULES` à partir de `window.Module00` … `window.Module20` (boucle `i < 21`, avec garde `if (M)`) ; chaque nouveau module doit aussi avoir son `<script>` dans `index.html`.
- Validation syntaxique rapide (pas de `node` requis) : `python3 tools/check_js.py js/data/moduleNN.js`.