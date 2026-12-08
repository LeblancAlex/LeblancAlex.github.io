---
titre: "Glissière de caméra motorisée"
resume: "Un rail motorisé pour des vidéos en accéléré qui bougent doucement."
domaines: ["Mécanique", "Contrôle du mouvement"]
difficulte: 2
materiel: "Profilé d'aluminium, courroie, moteur pas-à-pas et son pilote, microcontrôleur. En option : un deuxième moteur pour pivoter la caméra."
defi: "Programmer des profils de vitesse et d'accélération pour un mouvement fluide, sans vibration."
ordre: 10
ressources:
  - outils/arduino
  - outils/platformio
  - outils/onshape
---

## Étapes suggérées

1. Assemblez le rail en aluminium, le chariot et la courroie.
2. Faites avancer le chariot à vitesse constante avec le moteur pas-à-pas et son pilote.
3. Programmez des profils d'accélération (trapézoïdaux, puis en S), par exemple avec la bibliothèque AccelStepper.
4. Ajoutez un mode accéléré : le chariot avance d'un petit pas, la caméra prend une photo, et ainsi de suite.
5. Ajoutez le moteur de rotation et synchronisez les deux mouvements.
