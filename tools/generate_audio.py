#!/usr/bin/env python3
"""Génère les MP3 de prononciation dans audio/mots/.

Extrait tous les textes suédois des fichiers js/data/module*.js :
  - vocabulaire          → sv: '...'
  - questions / traductions → speakText: '...'
  - compréhension orale → sentence: '...'
  - dictées             → text: '...'
  - QCM à trous         → word: '...'
  - traductions         → answer: '...'

ATTENTION : la liste des patterns doit rester en phase avec les boutons
🔊 de js/quiz.js, js/app.js et js/flashcards.js. Après une génération,
relancer python3 tools/gen_manifest.py pour régénérer audio/manifest.json.

Nom de fichier : même règle de slug que AudioPlay.mp3Url (js/audio.js) :
  NFD → accents retirés → minuscules → ä/å→a, ö→o → non-alnum → tiret.

Moteur : edge-tts (voix sv-SE, gratuit, très naturelle).
Secours : gTTS si edge-tts échoue (ex. pas de connexion à Microsoft).

Usage :
  python3 tools/generate_audio.py              # génère les MP3 manquants
  python3 tools/generate_audio.py --force      # régénère tout
  python3 tools/generate_audio.py --gtts       # force gTTS (edge-tts bloqué/limité)
  python3 tools/generate_audio.py --check      # liste ce qu'il manque, sans rien créer

Dépendances (pip) :
  /home/nils/miniforge3/bin/pip3 install edge-tts gTTS
"""
import asyncio
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / 'js' / 'data'
OUT_DIR = ROOT / 'audio' / 'mots'

# Voix essayées dans l'ordre (edge-tts). La première qui marche est retenue.
EDGE_VOICES = ['sv-SE-Sofie3Neural', 'sv-SE-SofiaNeural', 'sv-SE-Gert3Neural']
GTTS_LANG = 'sv'


# Homophones qui se collisionnent avec la règle « ä/å → a, ö → o » :
# le fichier sans suffixe garde le mot le plus fréquent, l'autre reçoit
# un suffixe -2 (identique dans js/audio.js → slugOf()).
#   ar.mp3    = « är »  (verbe être)      ar-2.mp3  = « år » (an)
#   har.mp3   = « har » (verbe avoir)     har-2.mp3 = « här » (ici)
_SLUG_OVERRIDES = {
    'a\u030ar': 'ar-2',    # clé = « år » en NFD minuscules (U+030A = rond)
    'ha\u0308r': 'har-2',  # clé = « här » en NFD minuscules (U+0308 = tréma)
}


def slug(text: str) -> str:
    """Même règle que js/audio.js → slugOf()."""
    t = unicodedata.normalize('NFD', text)
    t = ''.join(ch for ch in t if not unicodedata.combining(ch))
    t = t.lower()
    key = unicodedata.normalize('NFD', text).lower()
    if key in _SLUG_OVERRIDES:
        return _SLUG_OVERRIDES[key]
    t = t.replace('ä', 'a').replace('å', 'a').replace('ö', 'o')
    t = re.sub(r'[^a-z0-9]+', '-', t)
    t = re.sub(r'^-+|-+$', '', t)
    return t


def unescape(s: str) -> str:
    return s.replace("\\'", "'").replace('\\"', '"').replace('\\\\', '\\')


def collect_texts() -> list[str]:
    """Tous les textes suédois à mettre en audio, dedupliqués dans l'ordre."""
    patterns = [
        r"""sv:\s*'((?:[^'\\]|\\.)*)'""",
        r"""speakText:\s*'((?:[^'\\]|\\.)*)'""",
        r"""sentence:\s*'((?:[^'\\]|\\.)*)'""",
        r"""text:\s*'((?:[^'\\]|\\.)*)'""",
        r"""word:\s*'((?:[^'\\]|\\.)*)'""",
        r"""answer:\s*'((?:[^'\\]|\\.)*)'""",
    ]
    texts: list[str] = []
    seen: set[str] = set()
    for f in sorted(DATA_DIR.glob('module*.js')):
        src = f.read_text(encoding='utf-8')
        for pat in patterns:
            for m in re.finditer(pat, src):
                t = unescape(m.group(1)).strip()
                if t and t not in seen:
                    seen.add(t)
                    texts.append(t)
    return texts


def make_edge():
    """Importe edge-tts (renvoie None si non installé)."""
    try:
        import edge_tts  # noqa: F401
        return edge_tts
    except ImportError:
        return None


def make_gttts():
    try:
        from gtts import gTTS
        return gTTS
    except ImportError:
        return None


def plan() -> list[tuple[str, str, Path]]:
    """[(texte, slug, chemin)] — les textes avec un slug valide."""
    out = []
    for t in collect_texts():
        s = slug(t)
        if s:
            out.append((t, s, OUT_DIR / (s + '.mp3')))
    return out


async def synth_edge(edge, text: str, path: Path) -> bool:
    """Tente edge-tts avec chaque voix du tableau. Vrai si écrit."""
    for voice in EDGE_VOICES:
        try:
            await edge.Communicate(text, voice=voice).save(str(path))
            if path.exists() and path.stat().st_size > 0:
                return True
        except Exception:
            continue
    return False


def synth_gtts(gTTS, text: str, path: Path) -> bool:
    try:
        tts = gTTS(text=text, lang=GTTS_LANG)
        tts.save(str(path))
        return path.exists() and path.stat().st_size > 0
    except Exception:
        return False


async def run(force: bool, check_only: bool, gtts_only: bool = False) -> int:
    items = plan()
    todo = [(t, s, p) for (t, s, p) in items
            if force or not (p.exists() and p.stat().st_size > 0)]
    skip = len(items) - len(todo)

    print(f'{len(items)} textes uniques → {len(todo)} à générer, {skip} déjà présents.')

    if check_only:
        for t, s, p in todo:
            print(f'  [manquant] {s}.mp3  ← {t!r}')
        return 0

    edge = None if gtts_only else make_edge()
    gTTS = make_gttts()
    if not edge and not gTTS:
        print('ERREUR : edge-tts et gTTS ne sont pas installés.')
        print("  /home/nils/miniforge3/bin/pip3 install edge-tts gTTS")
        return 2

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    ok = ko = 0
    for i, (t, s, p) in enumerate(todo, 1):
        made = False
        if edge:
            made = await synth_edge(edge, t, p)
        if not made and gTTS:
            made = synth_gtts(gTTS, t, p)
        if made:
            ok += 1
            print(f'  [{i}/{len(todo)}] {s}.mp3  ({p.stat().st_size} o)')
        else:
            ko += 1
            print(f'  [{i}/{len(todo)}] ÉCHEC  {s}.mp3  ← {t!r}')
    print(f'\nTerminé : {ok} MP3 générés, {ko} échecs, {skip} existants.')
    if ko:
        print('Les MP3 manquants seront couverts automatiquement par le TTS du navigateur.')
    return 1 if ko else 0


def main() -> int:
    force = '--force' in sys.argv
    check_only = '--check' in sys.argv
    gtts_only = '--gtts' in sys.argv
    try:
        return asyncio.run(run(force, check_only, gtts_only))
    except KeyboardInterrupt:
        print('\nInterrompu.')
        return 130


if __name__ == '__main__':
    sys.exit(main())
