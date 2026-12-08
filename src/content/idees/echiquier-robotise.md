---
titre: "Échiquier robotisé"
resume: "Les pièces se déplacent toutes seules pour jouer contre l'ordinateur ou contre quelqu'un à distance."
domaines: ["Robotique", "IA de jeu"]
difficulte: 4
materiel: "Chariot à deux axes sous la planche (courroies, moteurs pas-à-pas), électroaimant, pièces aimantées, capteurs de pièces, Raspberry Pi avec Stockfish."
defi: "Faire passer une pièce entre les autres sans les accrocher, et détecter les coups joués par l'humain."
ordre: 7
ressources:
  - outils/raspberry-pi
  - sites/stockfish
  - outils/python
  - outils/arduino
  - outils/onshape
---

## Étapes suggérées

1. Jouez contre Stockfish dans le terminal du Raspberry Pi avec la bibliothèque `python-chess`.
2. Construisez le chariot à deux axes sous la planche et envoyez-le à chaque case.
3. Ajoutez l'électroaimant et déplacez une pièce aimantée d'une case à l'autre.
4. Programmez des trajets qui passent entre les cases pour éviter les autres pièces.
5. Détectez les coups de l'humain avec des capteurs à effet Hall ou des interrupteurs à lames sous chaque case.
6. Reliez le tout : le Pi lit le coup, demande la réponse à Stockfish et commande le chariot.
