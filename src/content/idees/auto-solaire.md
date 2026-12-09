---
titre: "Petite auto téléguidée solaire"
resume: "Une auto commandée au cellulaire, qui roule à l'énergie du soleil."
domaines: ["Énergie", "Mécanique", "Embarqué"]
difficulte: 2
materiel: "Panneau solaire, supercondensateur ou petite pile avec circuit de charge protégé, deux moteurs, pilote de moteur, ESP32 (Bluetooth), châssis imprimé en 3D."
defi: "Le bilan d'énergie. Mesurer la courbe du panneau, choisir le stockage, calculer l'autonomie et le temps de recharge."
competition: "La plus grande distance parcourue avec une seule recharge. En hiver, les tests peuvent se faire sous une lampe puissante."
ordre: 2
ressources:
  - outils/esp32
  - outils/platformio
  - outils/python
  - outils/matplotlib
  - outils/onshape
---

## Étapes suggérées

1. Mesurer la courbe courant-tension du panneau avec des résistances de différentes valeurs, puis la tracer avec Python et Matplotlib.
2. Choisir le stockage (supercondensateur ou petite pile) et un circuit de charge protégé.
3. Faire tourner les deux moteurs avec le pilote et l'ESP32, sans le panneau.
4. Ajouter la commande par Bluetooth à partir du cellulaire.
5. Concevoir le châssis dans Onshape et l'imprimer.
6. Calculer l'autonomie prévue, puis la comparer à la distance réellement parcourue.
