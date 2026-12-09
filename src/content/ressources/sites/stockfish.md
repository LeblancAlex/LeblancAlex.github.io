---
nom: "Stockfish"
categorie: liees-aux-projets
description: "Le moteur d'échecs libre pour l'échiquier robotisé."
url: "https://stockfishchess.org"
ordre: 2
infos:
  "Prix": "Gratuit"
  "Licence": "GPL v3"
---

## Ce qu'on y trouve

Stockfish est un moteur d'échecs libre, l'un des plus forts au monde. Il reçoit une position et renvoie le coup qu'il juge le meilleur. Il communique avec d'autres programmes par le protocole UCI, et avec la bibliothèque Python `python-chess`, on l'utilise en quelques lignes.

## Par où commencer

- Installer Stockfish sur un Raspberry Pi (`sudo apt install stockfish`) et le tester avec `python-chess`.
- Baisser sa force avec l'option « Skill Level » pour qu'il soit possible de le battre.
