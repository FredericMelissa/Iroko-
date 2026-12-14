// Dessiner une pièce comme dans SketchUp (étape C) : un rectangle posé sur le sol ou sur une face, puis tiré en épaisseur.
// Fonctions pures, dans le repère du modèle (Z vertical, en cm). Un « plan de dessin » est une face alignée sur les axes :
//   { axe: k, valeur: coordonnée du plan sur l'axe k, signe: ±1 = côté d'où l'on dessine (normale sortante) }.
// Les coordonnées « dans le plan » [a, b] sont celles des deux autres axes, dans l'ordre croissant (axesPlan).
import { SEUIL_AIMANTATION, TOLERANCE_CHEVAUCHEMENT } from './constants.js'
import { boite } from './geometry.js'
import { ETENDUE_MIN } from './dimensions.js'

const arrondir = (v) => Math.round(v * 1e4) / 1e4
export const axesPlan = (k) => [0, 1, 2].filter((i) => i !== k)
export const arrondirAuPas = (v, pas) => (pas > 0 ? arrondir(Math.round(v / pas) * pas) : arrondir(v))

// Où un rayon (origine, direction) entre-t-il dans une boîte ? Renvoie la distance t et la face d'entrée
// (axe et signe de sa normale sortante), ou null. Méthode des « tranches » (une paire de plans par axe).
export function rayonContreBoite(origine, direction, min, max) {
  let tEntree = -Infinity
  let tSortie = Infinity
  let axe = -1
  let signe = 0
  for (let i = 0; i < 3; i++) {
    if (Math.abs(direction[i]) < 1e-12) {
      if (origine[i] < min[i] || origine[i] > max[i]) return null
      continue
    }
    let t1 = (min[i] - origine[i]) / direction[i]
    let t2 = (max[i] - origine[i]) / direction[i]
    const s = direction[i] > 0 ? -1 : 1 // un rayon qui avance vers +i entre par la face min, de normale -i
    if (t1 > t2) [t1, t2] = [t2, t1]
    if (t1 > tEntree) {
      tEntree = t1
      axe = i
      signe = s
    }
    if (t2 < tSortie) tSortie = t2
  }
  if (tEntree > tSortie || tSortie < 0 || tEntree < 0) return null
  return { t: tEntree, axe, signe }
}

// Distance t à laquelle le rayon traverse le plan (null s'il lui est parallèle ou s'il s'en éloigne)
export function parametreRayonPlan(origine, direction, plan) {
  if (Math.abs(direction[plan.axe]) < 1e-12) return null
  const t = (plan.valeur - origine[plan.axe]) / direction[plan.axe]
  return t > 0 ? t : null
}

export function intersectionRayonPlan(origine, direction, plan) {
  const t = parametreRayonPlan(origine, direction, plan)
  return t === null ? null : [0, 1, 2].map((i) => origine[i] + t * direction[i])
}

// Le plan de dessin sous le curseur : la face de pièce que le rayon touche en premier, sinon le sol (z = 0)
export function planSousCurseur(origine, direction, pieces) {
  let face = null
  for (const p of pieces) {
    const b = boite(p)
    const h = rayonContreBoite(origine, direction, b.min, b.max)
    if (h && (!face || h.t < face.t)) {
      face = { t: h.t, plan: { axe: h.axe, valeur: h.signe > 0 ? b.max[h.axe] : b.min[h.axe], signe: h.signe } }
    }
  }
  const sol = { axe: 2, valeur: 0, signe: 1 }
  const tSol = parametreRayonPlan(origine, direction, sol)
  if (face && (tSol === null || face.t <= tSol)) return face.plan
  return tSol === null ? null : sol
}

export const coordsPlan = (plan, p) => axesPlan(plan.axe).map((i) => p[i])
export function pointDepuisPlan(plan, [a, b]) {
  const p = [0, 0, 0]
  const [u, v] = axesPlan(plan.axe)
  p[plan.axe] = plan.valeur
  p[u] = a
  p[v] = b
  return p
}

// Deuxième coin du rectangle quand la souris est au point "pointPlan" : on arrondit le déplacement au pas
export function coin2Libre(coin1, coinCurseur, pas) {
  return [0, 1].map((i) => arrondir(coin1[i] + arrondirAuPas(coinCurseur[i] - coin1[i], pas)))
}

// Deuxième coin quand on a tapé les dimensions : le sens vient de la position de la souris (par défaut +, +)
export function coin2Saisi(coin1, [largeur, hauteur], sensSouris) {
  const signe = (i) => (sensSouris[i] < 0 ? -1 : 1)
  return [arrondir(coin1[0] + signe(0) * Math.abs(largeur)), arrondir(coin1[1] + signe(1) * Math.abs(hauteur))]
}

// "120x80", "120 ; 80", "4" ou "-4,5" → liste de nombres ; null si le texte n'est pas lisible
export function lireSaisie(texte) {
  const parties = texte.trim().split(/[x×;\s]+/i).filter(Boolean)
  if (parties.length === 0) return null
  const nombres = parties.map((p) => Number(p.replace(',', '.')))
  return nombres.every(Number.isFinite) ? nombres : null
}

// Aimantation de l'extrusion : la face tirée s'accroche au bord d'une pièce voisine (à moins du seuil) si l'emprise
// du rectangle recoupe ou touche celle de cette pièce. "rectangle" = [coin1, coin2] dans le plan.
export function aimanterExtrusion({ plan, rectangle, valeur, pieces, seuil = SEUIL_AIMANTATION }) {
  const [u, v] = axesPlan(plan.axe)
  const [c1, c2] = rectangle
  const plages = [[Math.min(c1[0], c2[0]), Math.max(c1[0], c2[0])], [Math.min(c1[1], c2[1]), Math.max(c1[1], c2[1])]]
  let meilleur = null
  for (const piece of pieces) {
    const b = boite(piece)
    const touche = [u, v].every((axe, j) => Math.min(plages[j][1], b.max[axe]) - Math.max(plages[j][0], b.min[axe]) >= -TOLERANCE_CHEVAUCHEMENT)
    if (!touche) continue
    for (const bord of [b.min[plan.axe], b.max[plan.axe]]) {
      const ecart = bord - valeur
      if (Math.abs(ecart) < seuil && (meilleur === null || Math.abs(ecart) < Math.abs(meilleur))) meilleur = ecart
    }
  }
  return meilleur === null ? valeur : arrondir(valeur + meilleur)
}

// Nom proposé à une pièce dessinée : « pièce N », où N suit le nombre de pièces du meuble (5 pièces : « pièce 6 »).
// Si ce nom existe déjà, on passe au numéro suivant : un nom n'est jamais en double.
export function nomParDefaut(pieces) {
  const pris = new Set(pieces.map((p) => p.nom.trim()))
  let n = pieces.length + 1
  while (pris.has(`pièce ${n}`)) n++
  return `pièce ${n}`
}

// Le rectangle [coin1, coin2] (dans le plan), tiré de "distance" cm le long de l'axe du plan (signée : + vers les valeurs
// croissantes) devient une pièce. Règle de nommage : l'épaisseur est ce qu'on a tiré, la longueur est le plus grand côté
// du rectangle. L'orientation est choisie pour que le « dessus » de la pièce soit la face tirée (côté de l'extrusion).
// Renvoie la pièce sans id ni nom, ou null si une dimension est inférieure à ETENDUE_MIN.
export function pieceDepuisRectangle({ plan, coin1, coin2, distance }) {
  const k = plan.axe
  const [u, v] = axesPlan(k)
  const eu = Math.abs(coin2[0] - coin1[0])
  const ev = Math.abs(coin2[1] - coin1[1])
  const et = Math.abs(distance)
  if (eu < ETENDUE_MIN || ev < ETENDUE_MIN || et < ETENDUE_MIN) return null

  const a0 = eu >= ev ? u : v // axe de la longueur
  const a1 = eu >= ev ? v : u // axe de la largeur
  const sd = distance >= 0 ? 1 : -1 // sens de l'extrusion
  // Signature de la permutation (a0, a1, k) : +1 si elle est paire. Le déterminant de l'orientation doit valoir +1.
  const perm = [a0, a1, k]
  let inversions = 0
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (perm[i] > perm[j]) inversions++
  const parite = inversions % 2 === 0 ? 1 : -1
  const orientation = [0, 0, 0, 0, 0, 0, 0, 0, 0]
  orientation[3 * a0 + 0] = 1 // la longueur suit l'axe a0
  orientation[3 * a1 + 1] = parite * sd // la largeur suit l'axe a1 (signe choisi pour garder un déterminant de +1)
  orientation[3 * k + 2] = sd // le dessus (épaisseur) regarde dans le sens de l'extrusion

  const min = [0, 0, 0]
  min[u] = Math.min(coin1[0], coin2[0])
  min[v] = Math.min(coin1[1], coin2[1])
  min[k] = Math.min(plan.valeur, plan.valeur + distance)
  const etendue = [0, 0, 0]
  etendue[u] = eu
  etendue[v] = ev
  etendue[k] = et
  return {
    forme: 'bloc',
    longueur: arrondir(etendue[a0]),
    largeur: arrondir(etendue[a1]),
    epaisseur: arrondir(et),
    position: { x: arrondir(min[0]), y: arrondir(min[1]), z: arrondir(min[2]) },
    orientation,
    faces: {},
  }
}

// Boîte (coins min et max, repère du modèle) pour l'aperçu : le rectangle à plat (distance 0) ou la boîte tirée
export function boiteApercu({ plan, coin1, coin2, distance = 0, epaisseurPlat = 0.2 }) {
  const k = plan.axe
  const [u, v] = axesPlan(k)
  const min = [0, 0, 0]
  const max = [0, 0, 0]
  min[u] = Math.min(coin1[0], coin2[0])
  max[u] = Math.max(coin1[0], coin2[0])
  min[v] = Math.min(coin1[1], coin2[1])
  max[v] = Math.max(coin1[1], coin2[1])
  const d = distance === 0 ? plan.signe * epaisseurPlat : distance
  min[k] = Math.min(plan.valeur, plan.valeur + d)
  max[k] = Math.max(plan.valeur, plan.valeur + d)
  return { min, max }
}