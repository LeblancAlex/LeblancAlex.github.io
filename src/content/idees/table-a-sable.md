---
titre: "Table à sable cinétique"
resume: "Une bille d'acier, guidée par un aimant sous le sable, trace des motifs."
domaines: ["Mécanique", "Maths", "Moteurs"]
difficulte: 3
materiel: "Bille d'acier, aimant puissant, deux moteurs pas-à-pas, mécanisme cartésien (X et Y) ou polaire (bras rotatif et chariot), sable fin, éclairage DEL."
defi: "Générer des motifs par code (spirales, rosaces, courbes de Lissajous), les convertir en coordonnées polaires et réduire le bruit des moteurs."
ordre: 4
ressources:
  - outils/arduino
  - outils/python
  - outils/numpy
  - outils/onshape
---

## Étapes suggérées

1. Choisissez le mécanisme : cartésien (deux axes, X et Y) ou polaire (bras rotatif et chariot).
2. Faites tourner un moteur pas-à-pas avec son pilote, puis les deux ensemble.
3. Générez des motifs en Python (spirales, rosaces, courbes de Lissajous) et convertissez-les en coordonnées pour la table.
4. Envoyez les coordonnées au microcontrôleur, par exemple sous forme de G-code.
5. Construisez la table, placez l'aimant sous la surface et faites un essai avec la bille.
6. Réduisez le bruit des moteurs (micropas, pilotes silencieux comme le TMC2209) et ajoutez l'éclairage.
