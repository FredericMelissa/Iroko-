// Tests de la quantité de bois : volumes, échelle, marge pour chutes et fiche de débit CSV.
import test from 'node:test'
import assert from 'node:assert/strict'
import { volumePiece, volumeTotal, volumeReel, avecMarge, margeValide, echelleValide, fmtM3 } from '../src/domain/bois.js'
import { listeDecoupe, genererCSV } from '../src/io/files.js'

const piece = (nom, l, w, e) => ({ nom, longueur: l, largeur: w, epaisseur: e })
const table = { nom: 'table', pieces: [piece('plateau', 120, 80, 4), ...[1, 2, 3, 4].map((i) => piece(`pied ${i}`, 70, 5, 5))] }
// la même table dessinée 10 fois trop petite
const maquette = { nom: 'maquette', pieces: [piece('plateau', 12, 8, 0.4), ...[1, 2, 3, 4].map((i) => piece(`pied ${i}`, 7, 0.5, 0.5))] }

test('volume : plateau 38400 cm³, pied 1750 cm³, table 45400 cm³', () => {
  assert.equal(volumePiece(table.pieces[0]), 38400)
  assert.equal(volumePiece(table.pieces[1]), 1750)
  assert.equal(volumeTotal(table.pieces), 45400)
})

test('échelle : le volume est multiplié par le CUBE de l\'échelle', () => {
  assert.equal(volumeReel(table.pieces, 1), 45400)
  assert.equal(volumeReel(table.pieces, 2), 45400 * 8)
  // une maquette à l'échelle 1/10 retrouve le volume de la vraie table avec une échelle de 10
  assert.ok(Math.abs(volumeReel(maquette.pieces, 10) - 45400) < 1e-6)
})

test('marge : 15 % de plus, et 0 % ne change rien', () => {
  assert.equal(Math.round(avecMarge(45400, 15)), 52210)
  assert.equal(avecMarge(45400, 0), 45400)
})

test('marge et échelle valides : on refuse 0, le négatif, NaN et l\'excès', () => {
  assert.ok(margeValide(0) && margeValide(15) && margeValide(100))
  assert.ok(!margeValide(-1) && !margeValide(101) && !margeValide(NaN))
  assert.ok(echelleValide(1) && echelleValide(10) && echelleValide(0.5))
  assert.ok(!echelleValide(0) && !echelleValide(-2) && !echelleValide(NaN) && !echelleValide(5000))
})

test('affichage en m³ avec une virgule', () => {
  assert.equal(fmtM3(45400), '0,0454')
  assert.equal(fmtM3(0), '0,0000')
})

test('liste de découpe : dimensions et volumes réels après échelle', () => {
  const liste = listeDecoupe(maquette, 10)
  assert.deepEqual(liste.map((g) => [g.longueur, g.largeur, g.epaisseur, g.quantite]), [[120, 80, 4, 1], [70, 5, 5, 4]])
  assert.deepEqual(liste.map((g) => Math.round(g.volume)), [38400, 7000])
  assert.deepEqual(listeDecoupe(table).map((g) => g.volume), [38400, 7000]) // échelle 1 par défaut
})

test('CSV : titre, liste des pièces, puis bois à prévoir (échelle 1)', () => {
  const csv = genererCSV(table, { marge: 15 })
  assert.match(csv, /FICHE DE DÉBIT : table/)
  assert.match(csv, /Échelle : 1 \(le meuble est dessiné à sa taille réelle/)
  assert.match(csv, /plateau;120;80;4;1;0,0384/)
  assert.match(csv, /pied 1, pied 2, pied 3, pied 4;70;5;5;4;0,007/)
  assert.match(csv, /Nombre de pièces à découper;;;;;5/)
  assert.match(csv, /sans chutes \(m³\);;;;;0,0454/)
  assert.match(csv, /Marge ajoutée pour les chutes \(%\);;;;;15/)
  assert.match(csv, /VOLUME DE BOIS À ACHETER, marge comprise \(m³\);;;;;0,0522/)
})

test('CSV : l\'échelle est écrite en clair et appliquée aux dimensions', () => {
  const csv = genererCSV(maquette, { marge: 15, echelle: 10 })
  assert.match(csv, /Échelle : 1 cm dessiné = 10 cm réels/)
  assert.match(csv, /plateau;120;80;4;1;0,0384/)
  assert.match(csv, /VOLUME DE BOIS À ACHETER, marge comprise \(m³\);;;;;0,0522/)
})
