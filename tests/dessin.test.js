// Tests de l'étape C : dessiner un rectangle sur une surface puis le tirer en pièce. Lancés avec les autres par : npm test
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  rayonContreBoite, planSousCurseur, intersectionRayonPlan, coordsPlan, pointDepuisPlan, coin2Libre, coin2Saisi,
  lireSaisie, aimanterExtrusion, nomParDefaut, pieceDepuisRectangle, boiteApercu, axesPlan,
} from '../src/domain/dessin.js'
import { boite, encombrement, orientationValide } from '../src/domain/geometry.js'
import { dimensionSurAxe } from '../src/domain/dimensions.js'
import { validerPiece } from '../src/domain/validation.js'
import { useStore } from '../src/store/useStore.js'

const table = JSON.parse(readFileSync(new URL('../src/data/table.json', import.meta.url), 'utf8'))
const [plateau] = table.pieces // plateau : x 0..120, y 0..80, z 70..74
const S = () => useStore.getState()
const unitaire = (v) => { const n = Math.hypot(...v); return v.map((x) => x / n) }

test('un rayon qui touche une boîte donne la face d\'entrée (axe et sens de la normale)', () => {
  const b = boite(plateau)
  // du dessus : entre par la face z max (normale +Z)
  assert.deepEqual(rayonContreBoite([60, 40, 200], [0, 0, -1], b.min, b.max), { t: 126, axe: 2, signe: 1 })
  // du dessous : entre par la face z min (normale -Z)
  assert.deepEqual(rayonContreBoite([60, 40, -50], [0, 0, 1], b.min, b.max), { t: 120, axe: 2, signe: -1 })
  // de côté (+Y) : entre par la face y max
  assert.deepEqual(rayonContreBoite([60, 300, 72], [0, -1, 0], b.min, b.max), { t: 220, axe: 1, signe: 1 })
  // de côté (-X)
  assert.equal(rayonContreBoite([-100, 40, 72], [1, 0, 0], b.min, b.max).signe, -1)
  // manqué, ou boîte derrière
  assert.equal(rayonContreBoite([500, 40, 200], [0, 0, -1], b.min, b.max), null)
  assert.equal(rayonContreBoite([60, 40, 200], [0, 0, 1], b.min, b.max), null)
  // rayon oblique
  const o = [200, 200, 200]; const d = unitaire([-140, -160, -128])
  const h = rayonContreBoite(o, d, b.min, b.max); assert.ok(h && h.t > 0)
})

test('le plan de dessin : la face de pièce touchée en premier, sinon le sol', () => {
  // du dessus, au-dessus du plateau : sa face du dessus
  assert.deepEqual(planSousCurseur([60, 40, 200], [0, 0, -1], table.pieces), { axe: 2, valeur: 74, signe: 1 })
  // du dessus, à côté du plateau : le sol
  assert.deepEqual(planSousCurseur([300, 40, 200], [0, 0, -1], table.pieces), { axe: 2, valeur: 0, signe: 1 })
  // d'en dessous, entre les pieds : le dessous du plateau
  assert.deepEqual(planSousCurseur([60, 40, 30], [0, 0, 1], table.pieces), { axe: 2, valeur: 70, signe: -1 })
  // sans pièce : le sol ; rayon qui part vers le ciel : rien
  assert.deepEqual(planSousCurseur([0, 0, 100], [0, 0, -1], []), { axe: 2, valeur: 0, signe: 1 })
  assert.equal(planSousCurseur([0, 0, 100], [0, 0, 1], []), null)
  // la face d'un pied touchée avant le sol
  assert.deepEqual(planSousCurseur([2, -100, 30], [0, 1, 0], table.pieces), { axe: 1, valeur: 0, signe: -1 })
})

test('conversions entre le point 3D et les coordonnées dans le plan', () => {
  const sol = { axe: 2, valeur: 0, signe: 1 }
  assert.deepEqual(axesPlan(2), [0, 1]); assert.deepEqual(axesPlan(1), [0, 2]); assert.deepEqual(axesPlan(0), [1, 2])
  assert.deepEqual(intersectionRayonPlan([10, 20, 100], [0, 0, -1], sol), [10, 20, 0])
  assert.equal(intersectionRayonPlan([10, 20, 100], [0, 1, 0], sol), null) // parallèle
  const face = { axe: 1, valeur: 80, signe: 1 } // face arrière du plateau : plan y = 80, coordonnées (x, z)
  assert.deepEqual(coordsPlan(face, [30, 80, 72]), [30, 72])
  assert.deepEqual(pointDepuisPlan(face, [30, 72]), [30, 80, 72])
})

test('rectangle : le deuxième coin suit le pas ; les dimensions tapées prennent le sens de la souris', () => {
  assert.deepEqual(coin2Libre([10, 10], [133.4, 55.6], 1), [133, 56])
  assert.deepEqual(coin2Libre([10, 10], [133.4, 55.6], 5), [135, 55])
  assert.deepEqual(coin2Libre([10, 10], [3.2, 20], 1), [3, 20]) // vers l'arrière
  assert.deepEqual(coin2Saisi([10, 10], [120, 80], [1, 1]), [130, 90])
  assert.deepEqual(coin2Saisi([10, 10], [120, 80], [-1, 1]), [-110, 90])
  assert.deepEqual(coin2Saisi([10, 10], [120, 80], [0, 0]), [130, 90]) // sens inconnu : vers le haut et la droite
})

test('saisie au clavier : 120x80, 120 ; 80, 4, -4,5', () => {
  assert.deepEqual(lireSaisie('120x80'), [120, 80])
  assert.deepEqual(lireSaisie('120,5 x 80'), [120.5, 80])
  assert.deepEqual(lireSaisie('120 ; 80'), [120, 80])
  assert.deepEqual(lireSaisie('4'), [4])
  assert.deepEqual(lireSaisie('-4,5'), [-4.5])
  assert.equal(lireSaisie(''), null); assert.equal(lireSaisie('abc'), null); assert.deepEqual(lireSaisie('12x'), [12])
})

test('une pièce dessinée a les bonnes dimensions, position et orientation sur chaque type de plan', () => {
  const cas = [
    ['sol, côté le plus long en X', { axe: 2, valeur: 0, signe: 1 }, [10, 10], [130, 90], 4],
    ['sol, côté le plus long en Y', { axe: 2, valeur: 0, signe: 1 }, [10, 10], [60, 130], 4],
    ['dessus du plateau', { axe: 2, valeur: 74, signe: 1 }, [10, 10], [40, 30], 5],
    ['dessous du plateau, tiré vers le bas', { axe: 2, valeur: 70, signe: -1 }, [0, 0], [5, 5], -70],
    ['face arrière du plateau', { axe: 1, valeur: 80, signe: 1 }, [10, 71], [90, 74], 12],
    ['face gauche du plateau', { axe: 0, valeur: 0, signe: -1 }, [10, 71], [60, 74], -6],
    ['tirée vers l\'intérieur', { axe: 2, valeur: 74, signe: 1 }, [10, 10], [40, 30], -2],
  ]
  for (const [nom, plan, c1, c2, d] of cas) {
    const piece = pieceDepuisRectangle({ plan, coin1: c1, coin2: c2, distance: d })
    assert.ok(piece, nom)
    assert.ok(orientationValide(piece.orientation), nom + ' : orientation')
    assert.deepEqual(validerPiece({ ...piece, id: 'x', nom: 'p' }), [], nom + ' : règles métier')
    // l'épaisseur est ce qu'on a tiré, sur l'axe du plan ; la longueur est le plus grand côté du rectangle
    assert.equal(piece.epaisseur, Math.abs(d), nom)
    assert.equal(dimensionSurAxe(piece, plan.axe), 'epaisseur', nom)
    assert.ok(piece.longueur >= piece.largeur, nom)
    // la boîte occupe exactement le rectangle, de plan.valeur à plan.valeur + d
    const [u, v] = axesPlan(plan.axe)
    const b = boite(piece); const e = encombrement(piece)
    assert.equal(e[plan.axe], Math.abs(d), nom)
    assert.equal(e[u], Math.abs(c2[0] - c1[0]), nom); assert.equal(e[v], Math.abs(c2[1] - c1[1]), nom)
    assert.equal(b.min[plan.axe], Math.min(plan.valeur, plan.valeur + d), nom)
    assert.equal(b.min[u], Math.min(c1[0], c2[0]), nom); assert.equal(b.min[v], Math.min(c1[1], c2[1]), nom)
  }
})

test('le dessus d\'une pièce dessinée regarde dans le sens de l\'extrusion (la teinte du « dessus » reste logique)', () => {
  // sol, extrusion vers le haut : orientation d'origine possible (dessus = +Z) pour un rectangle plus long en X
  const a = pieceDepuisRectangle({ plan: { axe: 2, valeur: 0, signe: 1 }, coin1: [0, 0], coin2: [120, 80], distance: 4 })
  assert.deepEqual(a.orientation.map((x) => x + 0), [1, 0, 0, 0, 1, 0, 0, 0, 1])
  // même chose pour un rectangle plus long en Y : le dessus reste +Z (colonne 3 de la matrice)
  const b = pieceDepuisRectangle({ plan: { axe: 2, valeur: 0, signe: 1 }, coin1: [0, 0], coin2: [50, 130], distance: 4 })
  assert.deepEqual([b.orientation[2], b.orientation[5], b.orientation[8]], [0, 0, 1])
  // tirée vers le bas : le dessus regarde vers -Z
  const c = pieceDepuisRectangle({ plan: { axe: 2, valeur: 70, signe: -1 }, coin1: [0, 0], coin2: [5, 5], distance: -70 })
  assert.deepEqual([c.orientation[2], c.orientation[5], c.orientation[8]], [0, 0, -1])
})

test('un rectangle ou une épaisseur trop petits ne donnent pas de pièce', () => {
  const plan = { axe: 2, valeur: 0, signe: 1 }
  assert.equal(pieceDepuisRectangle({ plan, coin1: [0, 0], coin2: [0, 50], distance: 4 }), null)
  assert.equal(pieceDepuisRectangle({ plan, coin1: [0, 0], coin2: [50, 50], distance: 0 }), null)
  assert.equal(pieceDepuisRectangle({ plan, coin1: [0, 0], coin2: [50, 0.05], distance: 4 }), null)
})

test('aimantation de l\'extrusion : la face tirée s\'accroche au dessous du plateau', () => {
  const plan = { axe: 2, valeur: 0, signe: 1 }
  const base = { plan, rectangle: [[0, 0], [5, 5]], pieces: table.pieces }
  assert.equal(aimanterExtrusion({ ...base, valeur: 69 }), 70) // face du dessus du pied à 1 cm du dessous du plateau
  assert.equal(aimanterExtrusion({ ...base, valeur: 71 }), 70) // de l'autre côté aussi
  assert.equal(aimanterExtrusion({ ...base, valeur: 40 }), 40) // rien à proximité
  assert.equal(aimanterExtrusion({ ...base, rectangle: [[300, 300], [305, 305]], valeur: 69 }), 69) // hors de l'emprise
})

test('nom par défaut : le numéro suit le nombre de pièces, sans jamais doubler un nom', () => {
  assert.equal(nomParDefaut([]), 'pièce 1')
  assert.equal(nomParDefaut(table.pieces), 'pièce 6') // la table de référence a 5 pièces
  assert.equal(nomParDefaut([...table.pieces, { nom: 'pièce 6' }]), 'pièce 7') // 6 pièces : le numéro 7
  assert.equal(nomParDefaut([{ nom: 'pièce 1' }, { nom: 'plateau' }]), 'pièce 3')
  assert.equal(nomParDefaut([{ nom: 'pièce 2' }]), 'pièce 3') // le nom « pièce 2 » est déjà pris : on passe au suivant
})

test('aperçu : le rectangle à plat est très mince, la boîte tirée a l\'épaisseur demandée', () => {
  const plan = { axe: 2, valeur: 74, signe: 1 }
  const plat = boiteApercu({ plan, coin1: [10, 10], coin2: [40, 30] })
  assert.deepEqual(plat.min, [10, 10, 74]); assert.ok(plat.max[2] - 74 < 0.5)
  const tire = boiteApercu({ plan, coin1: [10, 10], coin2: [40, 30], distance: -5 })
  assert.deepEqual([tire.min[2], tire.max[2]], [69, 74])
})

// ---------- Store : les trois étapes du dessin ----------

test('store : rectangle puis épaisseur créent une pièce, en une seule action annulable', () => {
  S().nouveauMeuble('essai'); S().definirOutil('rectangle')
  const sol = { axe: 2, valeur: 0, signe: 1 }
  assert.ok(S().commencerRectangle(sol, [10, 10]).ok)
  assert.ok(S().fixerRectangle([130, 90]).ok)
  assert.equal(S().meuble.pieces.length, 0) // rien n'est créé avant la dernière étape
  const avant = S().passe.length
  const r = S().terminerPiece(4)
  assert.ok(r.ok)
  const p = S().meuble.pieces[0]
  assert.deepEqual([p.nom, p.longueur, p.largeur, p.epaisseur], ['pièce 1', 120, 80, 4])
  assert.deepEqual(p.position, { x: 10, y: 10, z: 0 })
  assert.equal(S().dessin, null); assert.equal(S().selectionId, p.id); assert.equal(S().passe.length, avant + 1)
  S().annuler(); assert.equal(S().meuble.pieces.length, 0)
})

test('store : refus d\'un rectangle sans surface, d\'une épaisseur nulle, et annulation du tracé', () => {
  S().nouveauMeuble('essai'); S().definirOutil('rectangle')
  const sol = { axe: 2, valeur: 0, signe: 1 }
  S().commencerRectangle(sol, [10, 10])
  assert.equal(S().fixerRectangle([10, 50]).ok, false) // largeur nulle
  assert.match(S().message.texte, /trop petit/)
  assert.ok(S().fixerRectangle([60, 50]).ok)
  assert.equal(S().fixerRectangle([70, 70]).ok, false) // le 2e coin est déjà posé
  assert.equal(S().terminerPiece(0).ok, false); assert.match(S().message.texte, /épaisseur est trop petite/)
  assert.equal(S().meuble.pieces.length, 0)
  S().annulerDessin(); assert.equal(S().dessin, null)
  assert.equal(S().terminerPiece(4).ok, false) // rien à terminer
  S().commencerRectangle(sol, [0, 0]); S().definirOutil('deplacer'); assert.equal(S().dessin, null)
})

test('store : une pièce dessinée sous une pièce existante prend le nom suivant et s\'ajoute au meuble', () => {
  S().chargerMeuble(table); S().definirOutil('rectangle')
  S().commencerRectangle({ axe: 2, valeur: 70, signe: -1 }, [50, 30]); S().fixerRectangle([55, 35])
  assert.ok(S().terminerPiece(-70).ok)
  const p = S().meuble.pieces.at(-1)
  assert.equal(p.nom, 'pièce 6'); assert.deepEqual([p.longueur, p.largeur, p.epaisseur], [5, 5, 70]); assert.deepEqual(p.position, { x: 50, y: 30, z: 0 })
  assert.deepEqual(validerPiece(p, S().meuble.pieces), [])
})