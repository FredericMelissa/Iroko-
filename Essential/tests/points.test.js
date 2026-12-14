// Tests de l'étape B : points d'accroche et outil « Relier par points ». Lancés avec les autres par : npm test
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pointsDePiece, pointLePlusProche, positionApresLiaison } from '../src/domain/points.js'
import { useStore } from '../src/store/useStore.js'

const table = JSON.parse(readFileSync(new URL('../src/data/table.json', import.meta.url), 'utf8'))
const [plateau, pied1] = table.pieces
const S = () => useStore.getState()
const egaux = (a, b) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < 1e-9)

test('une pièce a 20 points d\'accroche : 8 extrémités et 12 milieux d\'arêtes, tous distincts', () => {
  const pts = pointsDePiece(plateau)
  assert.equal(pts.length, 20)
  assert.equal(pts.filter((p) => p.type === 'extremite').length, 8)
  assert.equal(pts.filter((p) => p.type === 'milieu').length, 12)
  assert.equal(new Set(pts.map((p) => p.position.join())).size, 20)
  assert.ok(pts.every((p) => p.pieceId === 'plateau'))
})

test('les extrémités sont les coins de la boîte, les milieux sont au centre d\'une arête', () => {
  const pts = pointsDePiece(plateau) // plateau : x 0..120, y 0..80, z 70..74
  const a = (pos) => pts.find((p) => egaux(p.position, pos))
  assert.equal(a([0, 0, 70]).type, 'extremite')
  assert.equal(a([120, 80, 74]).type, 'extremite')
  assert.equal(a([60, 0, 70]).type, 'milieu') // milieu de l'arête avant basse
  assert.equal(a([0, 40, 74]).type, 'milieu')
  assert.equal(a([120, 0, 72]).type, 'milieu') // milieu d'une arête verticale
  assert.equal(a([60, 40, 72]), undefined) // le centre de la pièce n'est pas un point d'accroche
})

test('les points suivent l\'orientation : un pied debout a ses coins sur 5 x 5 x 70', () => {
  const pts = pointsDePiece(pied1)
  assert.ok(pts.some((p) => egaux(p.position, [5, 5, 70])))
  assert.ok(pts.some((p) => egaux(p.position, [0, 0, 35]))) // milieu d'une arête verticale
})

test('le point le plus proche du curseur, dans le seuil, avec préférence aux extrémités', () => {
  const projeter = ([x, y]) => [x * 10, y * 10] // écran fictif : 10 pixels par cm
  const points = [
    { type: 'milieu', position: [10, 10, 0], pieceId: 'a' },
    { type: 'extremite', position: [10.4, 10, 0], pieceId: 'a' },
    { type: 'extremite', position: [50, 50, 0], pieceId: 'a' },
  ]
  // à 1 px du milieu et à 3 px de l'extrémité voisine : l'extrémité l'emporte (priorité de 3 px)
  assert.equal(pointLePlusProche({ points, curseur: [101, 100], projeter }).type, 'extremite')
  // loin de tout : rien
  assert.equal(pointLePlusProche({ points, curseur: [300, 300], projeter }), null)
  // seuil strict : 15 px d'un point ne suffit pas avec un seuil de 14
  assert.equal(pointLePlusProche({ points: [points[2]], curseur: [515, 500], projeter }), null)
  assert.ok(pointLePlusProche({ points: [points[2]], curseur: [513, 500], projeter }))
  // un point derrière la caméra (projection nulle) est ignoré
  assert.equal(pointLePlusProche({ points, curseur: [100, 100], projeter: () => null }), null)
})

test('relier : la pièce entière se déplace pour que le point saisi coïncide avec la cible', () => {
  const loin = { ...pied1, position: { x: 30, y: 30, z: 0 } }
  // point saisi : coin haut (x min, y min) du pied déplacé ; cible : coin bas du plateau
  assert.deepEqual(positionApresLiaison(loin, [30, 30, 70], [0, 0, 70]), { x: 0, y: 0, z: 0 })
  assert.deepEqual(positionApresLiaison(loin, [30, 30, 0], [0, 0, 70]), { x: 0, y: 0, z: 70 })
})

test('store : saisir puis relier, en une seule action annulable', () => {
  S().chargerMeuble(table)
  S().modifierPiece('pied1', { position: { x: 30, y: 30, z: 0 } })
  S().definirOutil('points')
  // sans sélection : refus avec message
  assert.equal(S().saisirPoint({ type: 'extremite', position: [30, 30, 70], pieceId: 'pied1' }).ok, false)
  S().selectionner('pied1')
  // on ne peut saisir qu'un point de la pièce sélectionnée
  assert.equal(S().saisirPoint({ type: 'extremite', position: [0, 0, 70], pieceId: 'plateau' }).ok, false)
  assert.ok(S().saisirPoint({ type: 'extremite', position: [30, 30, 70], pieceId: 'pied1' }).ok)
  // relier à un point de la même pièce : refusé
  assert.equal(S().relierParPoints({ type: 'extremite', position: [35, 35, 0], pieceId: 'pied1' }).ok, false)
  const avant = S().passe.length
  assert.ok(S().relierParPoints({ type: 'extremite', position: [0, 0, 70], pieceId: 'plateau' }).ok)
  assert.deepEqual(S().meuble.pieces[1].position, { x: 0, y: 0, z: 0 })
  assert.equal(S().grab, null)
  assert.equal(S().passe.length, avant + 1)
  assert.match(S().message.texte, /pied 1.*reliée.*plateau/)
  S().annuler()
  assert.deepEqual(S().meuble.pieces[1].position, { x: 30, y: 30, z: 0 })
})

test('changer d\'outil ou annuler la saisie efface le point saisi et l\'aperçu', () => {
  S().selectionner('pied1'); S().definirOutil('points')
  S().saisirPoint({ type: 'milieu', position: [30, 30, 35], pieceId: 'pied1' })
  S().definirApercu({ id: 'pied1', position: { x: 0, y: 0, z: 0 } })
  S().annulerSaisie()
  assert.equal(S().grab, null); assert.equal(S().apercu, null)
  S().saisirPoint({ type: 'milieu', position: [30, 30, 35], pieceId: 'pied1' })
  S().definirOutil('deplacer')
  assert.equal(S().grab, null)
})