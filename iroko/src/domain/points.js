// Points d'accroche (étape B) : les extrémités (8 coins) et les milieux d'arêtes (12) de chaque pièce.
// Fonctions pures : le calcul de l'écran est fourni par l'appelant, ce qui les rend testables sans Three.js.
import { boite } from './geometry.js'

const arrondir = (v) => Math.round(v * 1e4) / 1e4

// Les 20 points d'une pièce. Sur chaque axe, une coordonnée vaut min, max ou milieu :
// 3 axes à min ou max = un coin (extrémité) ; un axe au milieu, les deux autres à min ou max = milieu d'une arête.
export function pointsDePiece(piece) {
  const { min, max } = boite(piece)
  const valeur = (i, choix) => (choix === 'mid' ? (min[i] + max[i]) / 2 : choix === 'min' ? min[i] : max[i])
  const points = []
  for (const x of ['min', 'max']) {
    for (const y of ['min', 'max']) {
      for (const z of ['min', 'max']) {
        points.push({ type: 'extremite', position: [valeur(0, x), valeur(1, y), valeur(2, z)], pieceId: piece.id })
      }
    }
  }
  for (let k = 0; k < 3; k++) {
    for (const a of ['min', 'max']) {
      for (const b of ['min', 'max']) {
        const choix = [a, b]
        choix.splice(k, 0, 'mid') // l'axe k est au milieu de l'arête
        points.push({ type: 'milieu', position: [0, 1, 2].map((i) => valeur(i, choix[i])), pieceId: piece.id })
      }
    }
  }
  return points
}

// Le point le plus proche du curseur, à moins de "seuil" pixels. "projeter" convertit un point du modèle en
// position d'écran [px, py] (ou null s'il est derrière la caméra). À distance presque égale, une extrémité l'emporte.
export function pointLePlusProche({ points, curseur, projeter, seuil = 14 }) {
  let meilleur = null
  for (const point of points) {
    const ecran = projeter(point.position)
    if (!ecran) continue
    const distance = Math.hypot(ecran[0] - curseur[0], ecran[1] - curseur[1])
    if (distance > seuil) continue
    const score = distance - (point.type === 'extremite' ? 3 : 0)
    if (!meilleur || score < meilleur.score) meilleur = { point, score }
  }
  return meilleur ? meilleur.point : null
}

// Nouvelle position de la pièce quand son point "grab" est amené sur le point "cible" (déplacement de la pièce entière)
export function positionApresLiaison(piece, grab, cible) {
  return {
    x: arrondir(piece.position.x + cible[0] - grab[0]),
    y: arrondir(piece.position.y + cible[1] - grab[1]),
    z: arrondir(piece.position.z + cible[2] - grab[2]),
  }
}