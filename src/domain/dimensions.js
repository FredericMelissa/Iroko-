// Redimensionner une pièce directement dans la vue (étape A) : cotes éditables et tirer/pousser une face.
// Fonctions pures, sans Three.js ni React. k = indice de l'axe du monde (0 = X, 1 = Y, 2 = Z).
import { SEUIL_AIMANTATION, TOLERANCE_CHEVAUCHEMENT } from './constants.js'
import { boite } from './geometry.js'

const arrondir = (v) => Math.round(v * 1e4) / 1e4
const CLES = ['longueur', 'largeur', 'epaisseur']
const COORDONNEES = ['x', 'y', 'z']
export const ETENDUE_MIN = 0.1 // cm : une dimension reste strictement positive (RM3)

// Quelle dimension de la pièce (longueur, largeur ou épaisseur) s'étend sur l'axe k du monde ?
// L'orientation est une matrice de quarts de tour : sur chaque ligne, une seule colonne vaut ±1.
export function dimensionSurAxe(piece, k) {
  const o = piece.orientation
  const colonne = [0, 1, 2].find((c) => Math.abs(o[3 * k + c]) === 1)
  return CLES[colonne]
}

// Donne à la pièce l'étendue demandée sur l'axe k, en gardant fixe la face opposée à celle qu'on déplace :
// cote 'max' : le coin minimal ne bouge pas ; cote 'min' : c'est la face du dessus (max) qui reste en place.
// Renvoie les changements à appliquer à la pièce (la dimension, et la position si la face 'min' bouge).
export function redimensionner(piece, k, cote, etendue) {
  const valeur = arrondir(etendue)
  const changements = { [dimensionSurAxe(piece, k)]: valeur }
  if (cote === 'min') {
    changements.position = { ...piece.position, [COORDONNEES[k]]: arrondir(boite(piece).max[k] - valeur) }
  }
  return changements
}

// Aimantation d'une face : la coordonnée est ramenée sur le bord voisin le plus proche s'il est à moins du seuil.
// Seules comptent les pièces dont l'emprise recoupe ou touche celle de la pièce sur les deux autres axes.
export function aimanterBord(piece, k, valeur, autres, seuil = SEUIL_AIMANTATION) {
  const B = boite(piece)
  const transverses = [0, 1, 2].filter((i) => i !== k)
  let meilleur = null
  for (const autre of autres) {
    if (autre.id === piece.id) continue
    const O = boite(autre)
    const emprise = transverses.every(
      (i) => Math.min(B.max[i], O.max[i]) - Math.max(B.min[i], O.min[i]) >= -TOLERANCE_CHEVAUCHEMENT
    )
    if (!emprise) continue
    for (const bord of [O.min[k], O.max[k]]) {
      const ecart = bord - valeur
      if (Math.abs(ecart) < seuil && (meilleur === null || Math.abs(ecart) < Math.abs(meilleur))) meilleur = ecart
    }
  }
  return meilleur === null ? valeur : arrondir(valeur + meilleur)
}

// Tirer/pousser une face : "piece" est la pièce au début du glissement, "delta" le déplacement de la souris
// le long de l'axe (cm). La face suit la souris par multiples du pas, puis s'aimante aux bords voisins.
export function redimensionnerParGlissement({ piece, k, cote, delta, pas, aimantation, autres }) {
  const b = boite(piece)
  const depart = cote === 'max' ? b.max[k] : b.min[k]
  let face = arrondir(depart + (pas > 0 ? Math.round(delta / pas) * pas : delta))
  if (aimantation) face = aimanterBord(piece, k, face, autres)
  let etendue = cote === 'max' ? face - b.min[k] : b.max[k] - face
  if (etendue < ETENDUE_MIN) etendue = ETENDUE_MIN
  return redimensionner(piece, k, cote, etendue)
}