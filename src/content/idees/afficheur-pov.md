---
titre: "Afficheur à persistance rétinienne"
resume: "Une barre de DEL qui tourne très vite et fait apparaître une image ou l'heure dans le vide."
domaines: ["Électronique", "Mécanique"]
difficulte: 2
materiel: "Barre de DEL adressables, moteur, capteur à effet Hall, microcontrôleur rapide, alimentation de la partie tournante."
defi: "Synchroniser l'affichage à chaque tour et équilibrer la pièce."
securite: "La pièce tourne vite. Prévoyez un couvercle transparent."
ordre: 9
ressources:
  - outils/esp32
  - outils/arduino
  - outils/platformio
---

## Étapes suggérées

1. Faites afficher des couleurs à la barre de DEL adressables à partir du microcontrôleur.
2. Montez la barre sur le moteur et équilibrez la partie tournante.
3. Repérez chaque tour avec le capteur à effet Hall et un aimant fixe.
4. Mesurez la durée d'un tour et découpez-la en colonnes pour afficher une image.
5. Trouvez comment alimenter la partie tournante : pile embarquée ou bague collectrice.
6. Installez le couvercle transparent avant de tester à pleine vitesse.
