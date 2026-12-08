---
titre: "Horloge à tubes Nixie"
resume: "Des tubes néon des années 1960 affichent l'heure en orange."
domaines: ["Électronique", "Haute tension"]
difficulte: 4
materiel: "Tubes Nixie, module d'alimentation survolteur (environ 170 V), circuit de pilotage des tubes, ESP32 qui prend l'heure par Wi-Fi, boîtier imprimé en 3D ou en bois."
defi: "Concevoir le circuit de pilotage et un boîtier soigné."
securite: "170 V peut blesser. Utilisez un module d'alimentation tout fait et faites vérifier le montage avant la mise sous tension."
ordre: 1
ressources:
  - outils/esp32
  - outils/platformio
  - outils/kicad
  - outils/onshape
---

## Étapes suggérées

1. Lisez sur le fonctionnement des tubes Nixie et choisissez un modèle facile à trouver.
2. Achetez un module survolteur 170 V déjà assemblé et testé. N'en fabriquez pas un vous-même.
3. Faites afficher un seul chiffre sur un seul tube, sur une plaque d'essai, avec quelqu'un qui vérifie le montage.
4. Programmez l'ESP32 pour obtenir l'heure par Wi-Fi (protocole NTP) et la convertir en chiffres.
5. Dessinez le circuit imprimé de tous les tubes dans KiCad.
6. Concevez le boîtier dans Onshape, en isolant toute la partie haute tension.
