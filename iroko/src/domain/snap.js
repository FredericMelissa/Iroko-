// Déplacement à la souris le long d'un axe : projection de la souris sur l'axe, pas réglable, aimantation (F-05, F-19).
// Tout est calculé ici, sans Three.js ni React : ce sont des fonctions pures, faciles à tester.
import { SEUIL_AIMANTATION, TOLERANCE_CHEVAUCHEMENT } from './constants.js'
import { boite, encombrement } from './geometry.js'

const arrondir = (v) => Math.round(v * 1e4) / 1e4 // évite 0,30000000000000004 après des additions
const INDICE = { X: 0, Y: 1, Z: 2 }
export const indiceAxe = (axe) => INDICE[axe]

const produit = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

// Où, sur la droite (pointAxe + t * directionAxe), se trouve le point le plus proche du rayon issu de la souris ?
// Renvoie t, ou null si le rayon est parallèle à l'axe (on ne peut alors pas savoir où est la souris sur l'axe).
export function parametreSurAxe(origineRayon, directionRayon, pointAxe, directionAxe) {
  const w = [0, 1, 2].map((i) => pointAxe[i] - origineRayon[i])
  const a = produit(directionAxe, directionAxe)
  const b = produit(directionAxe, directionRayon)
  const c = produit(directionRayon, directionRayon)
  const d = produit(directionAxe, w)
  const e = produit(directionRayon, w)
  const denominateur = a * c - b * b
  if (Math.abs(denominateur) < 1e-9) return null
  return (b * e - c * d) / denominateur
}

// Aimantation (F-19) : sur l'axe du glissement, les deux bords de la pièce sont comparés aux bords des autres pièces
// dont l'emprise recoupe la sienne sur les deux autres axes (un simple contact compte : c'est ainsi qu'un pied
// sous le plateau s'aligne sur son bord). Si le plus petit écart est inférieur au seuil, la pièce est décalée de cet écart.
export function aimanter(piece, axe, valeur, autres, seuil = SEUIL_AIMANTATION) {
  const k = INDICE[axe]
  const cle = axe.toLowerCase()
  const taille = encombrement(piece)[k]
  const B = boite({ ...piece, position: { ...piece.position, [cle]: valeur } })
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
      for (const mien of [valeur, valeur + taille]) {
        const ecart = bord - mien
        if (Math.abs(ecart) < seuil && (meilleur === null || Math.abs(ecart) < Math.abs(meilleur))) meilleur = ecart
      }
    }
  }
  return meilleur === null ? valeur : arrondir(valeur + meilleur)
}

// Position de la pièce pendant un glissement. "piece" est la pièce au début du glissement, "delta" le déplacement
// de la souris le long de l'axe (cm). Le déplacement est arrondi à un multiple du pas, puis aimanté si demandé.
export function positionPendantGlissement({ piece, axe, delta, pas, aimantation, autres }) {
  const cle = axe.toLowerCase()
  const deplacement = pas > 0 ? Math.round(delta / pas) * pas : delta
  let valeur = arrondir(piece.position[cle] + deplacement)
  if (aimantation) valeur = aimanter(piece, axe, valeur, autres)
  return { ...piece.position, [cle]: valeur }
}

// "Coller contre" (F-21) : la pièce se déplace perpendiculairement à la face cliquée de la cible, jusqu'au contact ;
// ses deux autres coordonnées ne changent pas. "direction" est la normale de la face cliquée (repère du modèle).
export function positionCollee(piece, cible, direction) {
  const k = direction.findIndex((v) => v !== 0)
  const cle = ['x', 'y', 'z'][k]
  const C = boite(cible)
  const taille = encombrement(piece)[k]
  const valeur = direction[k] > 0 ? C.max[k] : C.min[k] - taille
  return { ...piece.position, [cle]: arrondir(valeur) }
}