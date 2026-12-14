# Guide d'utilisation d'Iroko

## Démarrage

Au lancement, un écran propose : **Nouveau meuble**, **Ouvrir un fichier** ou **Ouvrir la table de référence**.

## La vue 3D

- Clic gauche glissé : tourner autour du meuble (y compris par en dessous). Molette : zoom. Clic droit glissé : déplacer la vue.
- Boutons **Face, Dessus, Dessous, Gauche, Droite** : vues standard. **Recentrer** cadre tout le meuble.
- Axes : X rouge, Y vert, Z bleu (vertical). La demi-ligne en pointillés est le côté négatif.
- Un clic sur une pièce la sélectionne ; un clic dans le vide la désélectionne.

## Parcours de la table de référence

1. **Nouveau** : un espace de travail vide.
2. Créer le plateau (nom `plateau`, 120 × 80 × 4 cm) puis un pied (70 × 5 × 5 cm).
3. Essayer une épaisseur de -4 : la saisie est refusée avec la raison.
4. Pivoter le pied (boutons « Pivoter de 90° ») pour qu'il soit debout, puis le déplacer avec les flèches colorées jusqu'au coin sous le plateau : l'aimantation le colle et l'aligne. Sinon, utiliser **Coller contre…** ou saisir ses coordonnées.
5. **Dupliquer** le pied trois fois (les noms sont uniques) et placer les autres pieds.
6. Tourner autour de la table, utiliser les vues standard, cliquer sur un pied pour lire ses mesures.
7. Choisir une teinte puis **Appliquer à la pièce** (plateau entier, puis un pied). Avec **Peindre une face**, colorer seulement le dessus du plateau.
8. **Annuler** puis **Rétablir** la peinture.
9. Superposer volontairement deux pièces : elles s'entourent de rouge et un avertissement s'affiche (il ne bloque rien).
10. **Enregistrer** (fichier `.iroko.json` téléchargé), **Nouveau**, puis **Ouvrir** : la table est identique.
11. **Exporter la liste (CSV)** : 1 plateau et 4 pieds identiques.

Le fichier de la table de référence est aussi disponible avec le bouton **Table de référence**.

## Réglages du déplacement

- **Pas** : le déplacement à la souris se fait par multiples du pas (1 cm par défaut).
- **Aimantation** : à moins de 2 cm d'un bord voisin, la pièce s'y colle. Se désactive par la case du panneau.

## Règles métier appliquées

Nom de meuble et de pièce non vides, dimensions strictement positives (décimales acceptées), noms de pièces
uniques, au moins une pièce pour enregistrer, orientation par quarts de tour, une teinte par face. Le
chevauchement de deux pièces est signalé sans bloquer.

## Limites connues

Fonctions de priorité Could du cahier non réalisées : bouton « Aligner au bord », repère visuel d'aimantation,
modèles de meubles prédéfinis, pièces cylindriques, textures avec grain de bois, raccourcis clavier.
Le besoin n'a pas été validé auprès d'un menuisier : Iroko est un prototype.
La contrainte de fluidité (30 images par seconde avec 50 pièces) n'a pas encore été mesurée.

## Ordinateur de développement

Mémoire : 16 Go. Stockage : SSD 256 Go. Processeur : [à compléter]. Carte graphique : [à compléter].
Navigateur utilisé : [à compléter].