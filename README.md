# Lära dig svenska — Apprendre le suédois

Site web interactif pour apprendre le suédois **de zéro (A0) à A2/B1**, destiné aux **locuteurs français**, en autodidacte.

Toutes les explications sont en français. Site statique : HTML + CSS + JavaScript vanilla, **aucun build**, compatible GitHub Pages (chemins relatifs).

## Lancer le site

Ouvre simplement `index.html` dans un navigateur, ou sers le dossier :

```bash
cd suedois
python3 -m http.server 8000
# → http://localhost:8000
```

Pour GitHub Pages : pousse le dépôt et active Pages sur la branche `main` (racine du dépôt).

## Ce qu'il y a dedans

- **18 modules** progressifs (A0 → A2/B1) : salutations, bases, noms & articles, présent, ordre des mots (SVO / V2), famille & maison, nourriture & restaurants, ville & shopping, passé, futur & modaux, adjectifs & comparaisons, temps & dates, voyage & météo, grande revue finale, puis le bloc avancé : présent parfait (har + supin), santé & corps, travail & opinions, raconter & décrire (som, man, passif).
- Chaque module : **vocabulaire** (20–35 mots avec traduction), **points de grammaire expliqués en français**, **20–28 exercices**.
- **6 types d'exercices** : QCM, mot manquant (avec banque de mots), association, dictée, compréhension orale, traduction FR → SV.
- **Prononciation** : MP3 générés (voix suédoise edge-tts) avec repli automatique sur la synthèse vocale du navigateur (Web Speech API, `sv-SE`) si le MP3 est absent. Boutons 🔊 sur le vocabulaire, les questions audio et les dictées, bouton « lent » (vitesse ×0,65). Compatible iPhone / iOS Safari (lecture démarrée directement dans le geste utilisateur).
- **Cartes mémoire** : « je savais / je revois », avec révisions globales aléatoires.
- **Tableau de bord** : progression et scores par module, sauvegardés dans `localStorage` (clé `suedois-progress-v1`).
- **Navigation clavier** et mise en page **responsive** (mobile / desktop).
- **Mode sombre** : bascule dans la barre de titre, mémorisée (`localStorage`), respecte `prefers-color-scheme` par défaut, sans flash au chargement.

## Structure

```
index.html              page unique (SPA, routage par hash)
css/style.css           styles
js/data/module00.js … module17.js   contenu des 18 modules
js/app.js               routeur, enregistrement des modules, revue, tableau de bord
js/quiz.js              moteur des 6 types d'exercices
js/flashcards.js        cartes mémoire
js/progress.js          progression (localStorage)
js/audio.js             lecture MP3 → TTS sv-SE
audio/mots/*.mp3        prononciation (générée par tools/generate_audio.py)
tools/generate_audio.py script de génération des MP3
tools/gen_manifest.py   régénération de audio/manifest.json (liste des slugs)
tools/check_js.py       vérification d'équilibrage des fichiers JS
```

## Audio

Les MP3 de `audio/mots/` sont nommés selon une règle de slug (accents retirés, `ä/å → a`, `ö → o`, non-alphanumérique → tiret) — identique à celle de `AudioPlay.slugOf()` dans `js/audio.js`. Deux homophones portent un suffixe `-2` (défini de façon identique dans `tools/generate_audio.py` et `js/audio.js`) : `ar-2.mp3` = « år » et `har-2.mp3` = « här ».

Le site charge `audio/manifest.json` (liste des slugs disponibles) au démarrage pour savoir quels mots ont un MP3 : régénérer ce fichier par `python3 tools/gen_manifest.py` après toute génération d'audio.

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
- `app.js` construit le registre `MODULES` à partir de `window.Module00` … `window.Module17` (boucle `i < 18`) ; chaque nouveau module doit aussi avoir son `<script>` dans `index.html`.
- Validation syntaxique rapide (pas de `node` requis) : `python3 tools/check_js.py js/data/moduleNN.js`.
