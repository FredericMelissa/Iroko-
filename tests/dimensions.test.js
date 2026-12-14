// Tests de l'étape A : redimensionner une pièce dans la vue (cotes éditables, tirer/pousser une face).
// Lancés avec les autres par : npm test
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dimensionSurAxe, redimensionner, redimensionnerParGlissement, aimanterBord, ETENDUE_MIN } from '../src/domain/dimensions.js'
import { encombrement } from '../src/domain/geometry.js'
import { validerPiece } from '../src/domain/validation.js'
import { useStore } from '../src/store/useStore.js'

const table = JSON.parse(readFileSync(new URL('../src/data/table.json', import.meta.url), 'utf8'))
const [plateau, pied1] = table.pieces
const S = () => useStore.getState()

test('la dimension qui s\'étend sur chaque axe dépend de l\'orientation de la pièce', () => {
  assert.deepEqual([0, 1, 2].map((k) => dimensionSurAxe(plateau, k)), ['longueur', 'largeur', 'epaisseur'])
  assert.deepEqual([0, 1, 2].map((k) => dimensionSurAxe(pied1, k)), ['epaisseur', 'largeur', 'longueur'])
})

test('redimensionner donne exactement l\'étendue demandée, même sur une pièce pivotée', () => {
  for (const [p, k, v] of [[plateau, 1, 55], [pied1, 2, 65], [pied1, 0, 8]]) {
    assert.equal(encombrement({ ...p, ...redimensionner(p, k, 'max', v) })[k], v)
  }
})

test('face "min" : la face opposée reste en place, la position suit', () => {
  assert.deepEqual(redimensionner(plateau, 0, 'min', 100), { longueur: 100, position: { x: 20, y: 0, z: 70 } })
})

test('tirer/pousser une face : le déplacement suit le pas', () => {
  const base = { piece: plateau, k: 0, cote: 'max', pas: 1, aimantation: false, autres: [] }
  assert.deepEqual(redimensionnerParGlissement({ ...base, delta: 10.4 }), { longueur: 130 })
  assert.deepEqual(redimensionnerParGlissement({ ...base, delta: -7, pas: 5 }), { longueur: 115 })
  assert.deepEqual(redimensionnerParGlissement({ ...base, cote: 'min', delta: 10 }), { longueur: 110, position: { x: 10, y: 0, z: 70 } })
  assert.deepEqual(redimensionnerParGlissement({ ...base, cote: 'min', delta: -6 }), { longueur: 126, position: { x: -6, y: 0, z: 70 } })
})

test('une dimension ne devient jamais nulle ni négative (RM3)', () => {
  const ecrase = redimensionnerParGlissement({ piece: plateau, k: 0, cote: 'max', delta: -500, pas: 1, aimantation: false, autres: [] })
  assert.equal(ecrase.longueur, ETENDUE_MIN)
  assert.deepEqual(validerPiece({ ...plateau, ...ecrase }), [])
})

test('aimantation d\'une face aux bords voisins (seuil 2 cm, pièces dans l\'emprise seulement)', () => {
  const v = { piece: pied1, k: 2, cote: 'max', pas: 1, aimantation: true, autres: table.pieces }
  assert.deepEqual(redimensionnerParGlissement({ ...v, delta: 1 }), { longueur: 70 }) // revient sous le plateau
  assert.deepEqual(redimensionnerParGlissement({ ...v, delta: 3 }), { longueur: 74 }) // attiré par le dessus du plateau
  assert.deepEqual(redimensionnerParGlissement({ ...v, delta: -10 }), { longueur: 60 }) // rien à proximité
  assert.deepEqual(redimensionnerParGlissement({ ...v, aimantation: false, delta: 1 }), { longueur: 71 })
  assert.equal(aimanterBord(pied1, 2, 71, [{ ...plateau, id: 'loin', position: { x: 500, y: 0, z: 70 } }]), 71)
})

test('cote modifiée dans la vue : acceptée si valide, refusée sinon, une seule action annulable', () => {
  S().chargerMeuble(table)
  const avant = S().passe.length
  assert.ok(S().redimensionnerAxe('plateau', 0, 100).ok)
  assert.equal(S().meuble.pieces[0].longueur, 100)
  assert.equal(S().passe.length, avant + 1)
  assert.equal(S().redimensionnerAxe('plateau', 0, -5).ok, false) // RM3
  assert.equal(S().redimensionnerAxe('plateau', 0, NaN).ok, false) // RM9
  assert.equal(S().meuble.pieces[0].longueur, 100)
  assert.ok(S().redimensionnerAxe('pied1', 2, 65).ok) // le pied est debout : l'axe Z mesure sa longueur
  assert.equal(S().meuble.pieces[1].longueur, 65)
  S().annuler(); S().annuler()
  assert.equal(S().meuble.pieces[0].longueur, 120)
})