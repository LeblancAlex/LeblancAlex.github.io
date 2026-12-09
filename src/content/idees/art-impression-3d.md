---
titre: "Art imprimé en 3D"
resume: "Une œuvre générée par du code et imprimée en 3D, par exemple un pavage de Penrose."
domaines: ["Maths", "Impression 3D", "Art génératif"]
difficulte: 2
materiel: "Une imprimante 3D et du filament PLA, idéalement de deux couleurs. Un cadre ou un panneau pour l'assemblage."
logiciel: "Python, un logiciel de CAO (Onshape, FreeCAD ou Blender) et un logiciel de tranchage"
defi: "Passer d'une forme mathématique à un fichier imprimable : une épaisseur suffisante, des surplombs que l'imprimante peut faire et, pour des pièces qui s'emboîtent, le bon jeu entre elles. Imprimer d'abord une petite version d'essai."
ordre: 13
ressources:
  - outils/python
  - outils/matplotlib
  - outils/onshape
  - outils/freecad
  - outils/blender
  - sites/printables
---

## Idées d'œuvres

- **Un pavage de Penrose.** Deux formes de losanges (ou un cerf-volant et une fléchette) couvrent le plan sans jamais former de motif qui se répète. Roger Penrose l'a décrit dans les années 1970. On peut imprimer les tuiles en deux couleurs et les assembler comme un casse-tête, ou imprimer un panneau en relief. Les quasicristaux, découverts par Dan Shechtman en 1982 (prix Nobel de chimie 2011), ont un ordre semblable. Voir le [pavage de Penrose](https://fr.wikipedia.org/wiki/Pavage_de_Penrose) sur Wikipédia.
- Une surface mathématique, comme un ruban de Möbius ou un gyroïde.
- Une lithophanie : une photo transformée en relief, qui apparaît quand on la place devant une lumière.
- Une fractale, comme l'éponge de Menger.

## Étapes suggérées

1. Choisir une œuvre. Pour un pavage de Penrose, lire sur les deux méthodes de construction : la subdivision de triangles de Robinson et la méthode des pentagrilles de de Bruijn.
2. Demander à l'agent d'écrire un programme Python qui génère le pavage et l'affiche avec Matplotlib. Vérifier que le rapport entre le nombre de losanges épais et de losanges minces s'approche du nombre d'or (environ 1,618).
3. Exporter les tuiles en SVG pour les extruder dans Onshape ou FreeCAD, ou générer directement des fichiers STL en Python avec la bibliothèque trimesh. Laisser un jeu d'environ 0,2 mm entre les pièces.
4. Imprimer quelques tuiles d'essai, ajuster le jeu, puis imprimer le reste.
5. Assembler les tuiles sur un panneau ou dans un cadre.
6. Garder le code, les essais ratés et des photos du résultat pour documenter le projet.
