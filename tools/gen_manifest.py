#!/usr/bin/env python3
"""Génère la liste des slugs des MP3 disponibles, en deux formats :

  - audio/manifest.json : pour un serveur HTTP (fetch) ;
  - audio/manifest.js   : `window.AUDIO_MANIFEST = [...]` — chargé par
    <script> dans index.html, indispensable pour le mode 100 % local
    (file://) où fetch() est bloqué par le navigateur.

Utilisé par js/audio.js pour décider SYNCHRONEMENT (dans le click)
si un MP3 existe — indispensable sur iOS/Safari, où audio.play()
doit être appelé pendant le geste utilisateur (aucun fetch avant).

Usage : python3 tools/gen_manifest.py
À relancer après chaque génération de MP3 (generate_audio.py).
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MOTS = ROOT / "audio" / "mots"
OUT_JSON = ROOT / "audio" / "manifest.json"
OUT_JS = ROOT / "audio" / "manifest.js"


def main():
    slugs = sorted(p.stem for p in MOTS.glob("*.mp3") if p.stat().st_size > 0)
    payload = json.dumps(slugs, ensure_ascii=False, separators=(",", ":"))

    OUT_JSON.write_text(payload + "\n", encoding="utf-8")
    OUT_JS.write_text(
        "/* Généré par tools/gen_manifest.py — ne pas éditer à la main. */\n"
        "window.AUDIO_MANIFEST = " + payload + ";\n",
        encoding="utf-8",
    )
    print(
        f"manifest.json + manifest.js : {len(slugs)} MP3 listés "
        f"({OUT_JS.stat().st_size} octets)"
    )


if __name__ == "__main__":
    main()