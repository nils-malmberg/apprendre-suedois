#!/usr/bin/env python3
"""Génère audio/manifest.json : liste des slugs des MP3 disponibles.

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
OUT = ROOT / "audio" / "manifest.json"


def main():
    slugs = sorted(p.stem for p in MOTS.glob("*.mp3") if p.stat().st_size > 0)
    OUT.write_text(
        json.dumps(slugs, ensure_ascii=False, separators=(",", ":")) + "\n",
        encoding="utf-8",
    )
    print(f"manifest.json : {len(slugs)} MP3 listés ({OUT.stat().st_size} octets)")


if __name__ == "__main__":
    main()
