---
titre: "Afficheur à palettes (split-flap)"
resume: "Des palettes qui basculent pour afficher des mots, comme sur les anciens tableaux de départs des gares."
domaines: ["Mécanique de précision"]
difficulte: 4
materiel: "Un moteur pas-à-pas par module, capteurs à effet Hall, palettes imprimées ou découpées, ESP32."
defi: "La précision mécanique et la synchronisation de plusieurs modules. Commencer par un seul module."
ordre: 5
ressources:
  - sites/splitflap
  - outils/esp32
  - outils/kicad
  - outils/onshape
---

## Étapes suggérées

1. Étudier le projet libre de Scott Bezek. Sa documentation décrit chaque pièce.
2. Fabriquer un seul module : palettes, tambour, moteur pas-à-pas et capteur à effet Hall.
3. Programmer la recherche de la position de départ avec le capteur, puis l'affichage d'une lettre.
4. Ajuster la mécanique jusqu'à ce que le module ne saute plus de palette.
5. Ajouter les modules un à un et les synchroniser à partir de l'ESP32.
6. Afficher des données : l'heure, la météo, un message envoyé du cellulaire.
