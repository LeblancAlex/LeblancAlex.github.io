---
nom: "Arduino"
categorie: electronique
description: "Cartes à microcontrôleur simples pour lire des capteurs et commander des moteurs ou des DEL; c'est souvent la première carte qu'on utilise en électronique."
url: "https://www.arduino.cc"
ordre: 1
infos:
  "Prix": "Logiciel gratuit, cartes vendues séparément"
  "Langage": "C++"
  "Matériel": "Libre (schémas publiés)"
---

## À quoi ça sert

Une carte Arduino, comme l'Arduino Uno, lit des capteurs (température, distance, lumière) et commande des moteurs, des DEL ou des relais. On la programme en C++ depuis l'ordinateur, par câble USB.

Il existe une bibliothèque pour presque chaque capteur, et des milliers de tutoriels.

## Pour commencer

1. Installez l'IDE Arduino (arduino.cc) ou l'extension PlatformIO dans VS Code.
2. Branchez la carte, ouvrez l'exemple Blink (Fichier > Exemples > Basics) et téléversez-le : la DEL de la carte clignote.
3. Ajoutez un capteur à la fois, et testez-le avant de passer au suivant.

## Bon à savoir

- Selon le modèle, une carte fonctionne en 5 V ou en 3,3 V. Vérifiez avant de brancher un capteur.
- Wokwi simule un montage Arduino dans le navigateur.
