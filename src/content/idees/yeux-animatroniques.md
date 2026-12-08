---
titre: "Yeux animatroniques"
resume: "Des yeux mécaniques qui suivent les gens du regard."
domaines: ["Mécanique", "Vision par ordinateur"]
difficulte: 2
materiel: "Servomoteurs (yeux et paupières), mécanisme imprimé en 3D, caméra, Raspberry Pi ou ordinateur avec détection de visages (OpenCV ou MediaPipe)."
defi: "Un mécanisme compact et des mouvements naturels (clignements, petits mouvements rapides des yeux)."
ordre: 11
ressources:
  - outils/raspberry-pi
  - outils/python
  - sites/printables
  - outils/onshape
---

## Étapes suggérées

1. Imprimez un mécanisme d'yeux existant (on en trouve sur Printables) pour comprendre le principe.
2. Commandez les servomoteurs, par exemple avec une carte de pilotage PCA9685.
3. Détectez les visages dans l'image de la caméra avec OpenCV ou MediaPipe.
4. Convertissez la position du visage dans l'image en angles pour les servomoteurs.
5. Ajoutez des clignements et de petits mouvements aléatoires pour que le regard paraisse naturel.
