---
nom: "Raspberry Pi"
categorie: electronique
description: "Petit ordinateur sous Linux de la taille d'une carte de crédit; on le choisit quand le projet a besoin d'une caméra, d'un écran ou d'Internet, comme le miroir intelligent."
url: "https://www.raspberrypi.com"
ordre: 2
infos:
  "Fabricant": "Raspberry Pi Ltd (Royaume-Uni)"
  "Système": "Raspberry Pi OS (Linux)"
  "Langages": "Python et tous les langages de Linux"
---

## À quoi ça sert

Le Raspberry Pi est un petit ordinateur complet : processeur, mémoire, ports USB et HDMI, Wi-Fi, et une carte microSD comme disque. Il fait tourner Linux, donc on peut y installer Python, un serveur web ou un navigateur.

On branche des capteurs et des moteurs sur ses broches GPIO, comme sur un Arduino. On le choisit quand le projet a besoin d'une caméra, d'un écran, d'Internet ou de beaucoup de calcul (vision par ordinateur, moteur d'échecs).

## Pour commencer

1. Préparez la carte microSD avec Raspberry Pi Imager, qui installe Raspberry Pi OS.
2. Dans Imager, configurez le Wi-Fi et SSH pour utiliser le Pi sans écran ni clavier.
3. Connectez-vous depuis VS Code avec l'extension Remote - SSH pour écrire le code sur le Pi.

## Bon à savoir

- Les broches GPIO fonctionnent en 3,3 V. Du 5 V sur une broche peut endommager le Pi.
- Utilisez une alimentation adaptée au modèle. Une alimentation trop faible cause des plantages.
