---
nom: "Python"
categorie: langages
description: "Langage polyvalent et facile à apprendre pour les calculs, l'analyse de données, les graphiques et la vision par ordinateur; c'est le langage de la plupart des idées de projets du site."
url: "https://www.python.org"
ordre: 1
infos:
  "Prix": "Gratuit"
  "Licence": "PSF"
  "Créé en": "1991, par Guido van Rossum"
---

## À quoi ça sert

Python est un langage facile à lire et très répandu en sciences. Avec ses bibliothèques, il sert à analyser des données (NumPy, pandas), à tracer des graphiques (Matplotlib), à résoudre des équations (SciPy), à faire de la vision par ordinateur (OpenCV) et de l'apprentissage automatique.

Le Raspberry Pi se programme en Python, et MicroPython fonctionne sur l'ESP32.

## Pour commencer

1. Installer Python depuis python.org. Sous Windows, cocher « Add python.exe to PATH » pendant l'installation.
2. Dans VS Code, installer l'extension Python de Microsoft.
3. Créer un environnement virtuel par projet avec `python -m venv .venv`, puis installer les paquets avec `pip install numpy matplotlib`.
4. Pour s'exercer, Exercism a une série d'exercices en Python.

## Bon à savoir

- Les boucles Python sont plus lentes qu'en C++ ou en Julia, mais NumPy fait les calculs lourds en code compilé.
