// Tests automatiques d'Iroko : règles métier, géométrie, aimantation, fichiers, et la démonstration du cahier (section VII).
// Lancer avec : npm test   (utilise le lanceur de tests intégré à Node, rien à installer)
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { IDENTITE, QUART_DE_TOUR } from '../src/domain/constants.js'
import { encombrement, pivoter, multiplier, chevauche, orientationValide, modeleVersScene, sceneVersModele } from '../src/domain/geometry.js'
import { validerPiece, validerMeuble, nomUnique, avertissements, validerFichier } from '../src/domain/validation.js'
import { positionPendantGlissement, positionCollee } from '../src/domain/snap.js'
import { serialiser, lireFichier, listeDecoupe, genererCSV } from '../src/io/files.js'
import { useStore } from '../src/store/useStore.js'

const reference = JSON.parse(readFileSync(new URL('../src/data/table.json', import.meta.url), 'utf8'))
const S = () => useStore.getState()
const piece = (id, nom, l, w, e, x = 0, y = 0, z = 0) => ({
  id, nom, forme: 'bloc', longueur: l, largeur: w, epaisseur: e,
  position: { x, y, z }, orientation: [...IDENTITE], faces: {},
})
const regles = (erreurs) => erreurs.map((e) => e.regle)

// ---------- Règles métier : chaque règle avec un cas valide et un cas invalide ----------
test('RM1 : un meuble a un nom non vide', () => {
  assert.deepEqual(regles(validerMeuble({ nom: 'table', pieces: [] })), [])
  assert.deepEqual(regles(validerMeuble({ nom: '  ', pieces: [] })), ['RM1'])
})
test('RM2 : une pièce a un nom non vide', () => {
  assert.deepEqual(regles(validerPiece(piece('a', 'pied', 70, 5, 5))), [])
  assert.deepEqual(regles(validerPiece(piece('a', '', 70, 5, 5))), ['RM2'])
})
test('RM3 : les dimensions sont strictement positives', () => {
  assert.deepEqual(regles(validerPiece(piece('a', 'p', 1, 1, 1))), [])
  assert.deepEqual(regles(validerPiece(piece('a', 'p', 70, 5, -4))), ['RM3'])
  assert.deepEqual(regles(validerPiece(piece('a', 'p', 0, 5, 5))), ['RM3'])
})
test('RM4 : deux pièces ne portent pas le même nom ; un nom unique est généré à la création', () => {
  const a = piece('a', 'pied 1', 70, 5, 5)
  assert.deepEqual(regles(validerPiece(piece('b', 'pied 2', 70, 5, 5), [a])), [])
  assert.deepEqual(regles(validerPiece(piece('b', 'pied 1', 70, 5, 5), [a])), ['RM4'])
  assert.equal(nomUnique('pied 1', [a]), 'pied 2')
})
test('RM5 : un meuble enregistré contient au moins une pièce ; vide autorisé pendant l\'édition', () => {
  assert.deepEqual(regles(validerMeuble({ nom: 'x', pieces: [] })), [])
  assert.deepEqual(regles(validerMeuble({ nom: 'x', pieces: [] }, { pourEnregistrement: true })), ['RM5'])
})
test('RM6 : orientation par quarts de tour seulement (24 matrices)', () => {
  assert.ok(orientationValide(IDENTITE))
  assert.ok(!orientationValide([1, 0, 0, 0, 1, 0, 0, 0, -1])) // symétrie, pas une rotation
  assert.ok(!orientationValide([2, 0, 0, 0, 1, 0, 0, 0, 1]))
  const vus = new Set([IDENTITE.join()])
  let front = [IDENTITE]
  while (front.length) {
    const suite = []
    for (const m of front) for (const a of 'XYZ') {
      const r = multiplier(QUART_DE_TOUR[a], m)
      if (!vus.has(r.join())) { vus.add(r.join()); suite.push(r) }
    }
    front = suite
  }
  assert.equal(vus.size, 24)
})
test('RM6 : deux suites de pivots qui aboutissent à la même position donnent la même orientation', () => {
  const p = piece('a', 'p', 70, 5, 5)
  let a = p; for (let i = 0; i < 4; i++) a = { ...a, ...pivoter(a, 'X') }
  assert.deepEqual(a.orientation.map((v) => v + 0), IDENTITE)
  const xz = { ...p, ...pivoter({ ...p, ...pivoter(p, 'X') }, 'Z') }
  assert.ok(orientationValide(xz.orientation))
})
test('RM7 : une teinte inconnue ou une face inconnue est refusée', () => {
  assert.deepEqual(regles(validerPiece({ ...piece('a', 'p', 1, 1, 1), faces: { dessus: 'Teinte miel' } })), [])
  assert.deepEqual(regles(validerPiece({ ...piece('a', 'p', 1, 1, 1), faces: { dessus: 'Teinte rose' } })), ['RM7'])
  assert.deepEqual(regles(validerPiece({ ...piece('a', 'p', 1, 1, 1), faces: { toit: 'Teinte miel' } })), ['RM7'])
})
test('RM8 : le chevauchement est signalé, le simple contact non', () => {
  const plateau = piece('pl', 'plateau', 120, 80, 4, 0, 0, 70)
  const contact = { ...piece('c', 'pied', 5, 5, 70), position: { x: 0, y: 0, z: 0 } }
  const dedans = { ...contact, id: 'd', position: { x: 0, y: 0, z: 60 } }
  assert.equal(chevauche(plateau, contact), false)
  assert.equal(chevauche(plateau, dedans), true)
  assert.equal(avertissements([plateau, contact]).length, 0)
  assert.equal(avertissements([plateau, dedans]).length, 1)
})
test('RM9 : les dimensions décimales sont acceptées, le texte est refusé', () => {
  assert.deepEqual(regles(validerPiece(piece('a', 'p', 120.5, 5, 5))), [])
  assert.deepEqual(regles(validerPiece(piece('a', 'p', NaN, 5, 5))), ['RM9'])
})

// ---------- Géométrie, conversion de repère, aimantation ----------
test('un pied couché devient debout après un pivot ; le centre reste en place', () => {
  const p = piece('a', 'pied', 70, 5, 5)
  const debout = { ...p, ...pivoter(p, 'Y') }
  assert.deepEqual(encombrement(debout), [5, 5, 70])
  assert.deepEqual(debout.position, { x: 32.5, y: 0, z: -32.5 })
})
test('conversion modèle <-> scène : aller-retour', () => {
  assert.deepEqual(sceneVersModele(modeleVersScene([1, 2, 3])), [1, 2, 3])
})
test('aimantation : un pied à moins de 2 cm sous le plateau se colle et s\'aligne', () => {
  const [plateau, pied] = reference.pieces
  const avec = { aimantation: true, autres: reference.pieces }
  assert.equal(positionPendantGlissement({ piece: pied, axe: 'Z', delta: 1, pas: 1, ...avec }).z, 0)
  assert.equal(positionPendantGlissement({ piece: pied, axe: 'X', delta: 1, pas: 1, ...avec }).x, 0)
  assert.equal(positionPendantGlissement({ piece: pied, axe: 'X', delta: 40, pas: 1, ...avec }).x, 40) // loin des bords
  assert.equal(positionPendantGlissement({ piece: pied, axe: 'X', delta: 3.4, pas: 5, aimantation: false, autres: [plateau] }).x, 5)
})
test('Coller contre : le pied se place sous le plateau, ses autres coordonnées ne changent pas', () => {
  const [plateau, pied] = reference.pieces
  assert.deepEqual(positionCollee({ ...pied, position: { x: 7, y: 9, z: 30 } }, plateau, [0, 0, -1]), { x: 7, y: 9, z: 0 })
})

// ---------- Fichiers ----------
test('enregistrement puis réouverture : le meuble est identique', async () => {
  const resultat = await lireFichier({ text: async () => serialiser({ nom: reference.nom, pieces: reference.pieces }) })
  assert.ok(resultat.ok)
  assert.deepEqual(resultat.meuble.pieces, reference.pieces)
})
test('un fichier invalide est refusé avec un message', async () => {
  assert.equal((await lireFichier({ text: async () => 'pas du json' })).ok, false)
  assert.equal(validerFichier({ version: 9 })[0].regle, 'FICHIER')
  const mauvais = { ...reference, pieces: [{ ...reference.pieces[0], epaisseur: -4 }] }
  assert.deepEqual(regles(validerFichier(mauvais)), ['RM3'])
})
test('la table de référence est valide et sans chevauchement', () => {
  assert.deepEqual(validerFichier(reference), [])
  assert.deepEqual(avertissements(reference.pieces), [])
})

// ---------- Scénario de démonstration du cahier (section VII), de bout en bout ----------
test('démonstration : construire, peindre, enregistrer, rouvrir et exporter la table', async () => {
  // 1. nouveau meuble
  S().nouveauMeuble('table')
  // 2. plateau et pied
  assert.ok(S().creerPiece({ nom: 'plateau', longueur: 120, largeur: 80, epaisseur: 4 }).ok)
  const idPlateau = S().meuble.pieces[0].id
  S().selectionner(null)
  const { id: idPied } = S().creerPiece({ nom: 'pied 1', longueur: 70, largeur: 5, epaisseur: 5 })
  // 3. épaisseur -4 : refusée, avec la raison
  const refus = S().creerPiece({ nom: 'x', longueur: 10, largeur: 10, epaisseur: -4 })
  assert.equal(refus.ok, false)
  assert.match(S().message.texte, /strictement positive/)
  // 4. pied debout, plateau à 70 cm, pied glissé : l'aimantation le colle sous le plateau
  S().modifierPiece(idPlateau, { position: { x: 0, y: 0, z: 70 } })
  S().pivoterPiece(idPied, 'Y')
  const pied = () => S().meuble.pieces.find((p) => p.id === idPied)
  assert.deepEqual(encombrement(pied()), [5, 5, 70])
  S().modifierPiece(idPied, { position: { x: 0, y: 0, z: -3 } })
  const colle = positionPendantGlissement({ piece: pied(), axe: 'Z', delta: 2, pas: 1, aimantation: true, autres: S().meuble.pieces })
  assert.equal(colle.z, 0)
  S().modifierPiece(idPied, { position: colle })
  // 5. dupliquer trois fois : noms uniques ; placer les autres pieds par coordonnées
  const copies = [1, 2, 3].map(() => S().dupliquerPiece(idPied).id)
  const noms = S().meuble.pieces.map((p) => p.nom)
  assert.equal(new Set(noms).size, noms.length)
  assert.deepEqual(noms, ['plateau', 'pied 1', 'pied 2', 'pied 3', 'pied 4'])
  const coins = [[115, 0], [0, 75], [115, 75]]
  copies.forEach((id, i) => S().modifierPiece(id, { position: { x: coins[i][0], y: coins[i][1], z: 0 } }))
  assert.deepEqual(avertissements(S().meuble.pieces), []) // la table est correcte
  // 7. teintes : plateau entier, un pied entier, puis le dessus du plateau seulement
  S().choisirTeinte('Teinte noisette'); S().peindrePiece(idPlateau, 'Teinte noisette')
  S().choisirTeinte('Teinte cacao'); S().peindrePiece(idPied, 'Teinte cacao')
  S().choisirTeinte('Teinte miel'); S().peindreFace(idPlateau, 'dessus', 'Teinte miel')
  const plateau = () => S().meuble.pieces[0]
  assert.equal(plateau().faces.dessus, 'Teinte miel'); assert.equal(plateau().faces.dessous, 'Teinte noisette')
  // 8. annuler puis rétablir la peinture
  S().annuler(); assert.equal(plateau().faces.dessus, 'Teinte noisette')
  S().retablir(); assert.equal(plateau().faces.dessus, 'Teinte miel')
  // 9. superposer deux pièces : chevauchement signalé, saisie non bloquée
  S().modifierPiece(copies[0], { position: { x: 115, y: 0, z: 60 } })
  assert.equal(avertissements(S().meuble.pieces).length, 1)
  S().annuler(); assert.equal(avertissements(S().meuble.pieces).length, 0)
  // 10. enregistrer, fermer, rouvrir : identique
  const meuble = S().meuble
  const rouvert = await lireFichier({ text: async () => serialiser(meuble) })
  assert.ok(rouvert.ok)
  S().chargerMeuble(rouvert.meuble)
  assert.deepEqual(S().meuble, { nom: 'table', pieces: meuble.pieces })
  // 11. export : 1 plateau et 4 pieds identiques
  const liste = listeDecoupe(S().meuble)
  assert.deepEqual(liste.map((g) => [g.nom, g.quantite]), [['plateau', 1], ['pied 1, pied 2, pied 3, pied 4', 4]])
  assert.match(genererCSV(S().meuble), /plateau;120;80;4;1/)
})