---
nom: "PlatformIO"
categorie: electronique
description: "Extension VS Code pour programmer Arduino, ESP32 et d'autres microcontrôleurs, avec gestion automatique des bibliothèques."
url: "https://platformio.org"
ordre: 4
infos:
  "Prix": "Gratuit"
  "Fonctionne dans": "VS Code"
---

## À quoi ça sert

PlatformIO est une extension de VS Code pour programmer les microcontrôleurs : Arduino, ESP32, Raspberry Pi Pico, STM32 et des centaines d'autres cartes. Chaque projet a un fichier `platformio.ini` qui indique la carte et les bibliothèques; PlatformIO télécharge le reste.

On travaille dans VS Code, avec la complétion du code, Git et l'agent d'IA.

## Pour commencer

1. Installez l'extension PlatformIO IDE dans VS Code.
2. Créez un projet, choisissez votre carte et le cadre « Arduino ».
3. Ajoutez les bibliothèques avec la ligne `lib_deps` du fichier `platformio.ini`.

## Bon à savoir

- Le code s'écrit dans `src/main.cpp` au lieu d'un fichier `.ino`. Il faut ajouter `#include <Arduino.h>` en haut du fichier.
