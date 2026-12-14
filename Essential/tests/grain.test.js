// Tests de l'étape D : grain du bois (sens du fil, échelle, règles, peinture). Lancés avec les autres par : npm test
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { IDENTITE, QUART_DE_TOUR, GRAINS, GAIN_GRAIN, FACES } from '../src/domain/constants.js'
import { multiplier, encombrement } from '../src/domain/geometry.js'
import { axeGrain, uvDeFace, transformerUV } from '../src/domain/grain.js'
import { validerPiece } from '../src/domain/validation.js'
import { creerGeometrie } from '../src/scene/geometrieGrain.js'
import { faceDeMateriau } from '../src/domain/faces.js'
import { serialiser, lireFichier } from '../src/io/files.js'
import { useStore } from '../src/store/useStore.js'

const table = JSON.parse(readFileSync(new URL('../src/data/table.json', import.meta.url), 'utf8'))
const S = () => useStore.getState()

// Les 24 orientations par quarts de tour
function toutesLesOrientations() {
  const vus = new Map([[IDENTITE.join(), IDENTITE]])
  let front = [IDENTITE]
  while (front.length) {
    const suite = []
    for (const m of front) for (const a of 'XYZ') {
      const r = multiplier(QUART_DE_TOUR[a], m)
      if (!vus.has(r.join())) { vus.set(r.join(), r); suite.push(r) }
    }
    front = suite
  }
  return [...vus.values()]
}

test('les grains sont connus du domaine, avec une échelle et un gain de luminosité', () => {
  assert.equal(GRAINS.length, 5)
  assert.ok(GRAINS.every((g) => g.nom.startsWith('Grain') && g.echelle > 0))
  assert.ok(GAIN_GRAIN > 1 && GAIN_GRAIN < 2)
})

test('axe du grain : la longueur de la pièce, dans le repère de la scène (x, y vertical, z)', () => {
  assert.equal(axeGrain({ orientation: IDENTITE }), 0) // longueur selon X du modèle = x de la scène
  assert.equal(axeGrain({ orientation: [0, 0, 1, 0, 1, 0, -1, 0, 0] }), 1) // pied debout : longueur verticale = y de la scène
  assert.equal(axeGrain({ orientation: [0, -1, 0, 1, 0, 0, 0, 0, 1] }), 2) // longueur selon Y du modèle = z de la scène
})

test('échelle : une image couvre "echelle" cm sur chaque côté de la face', () => {
  // plateau à plat 120 x 80 x 4 (scène : 120, 4, 80), grain selon x, échelle 80 : face du dessus (+y, index 2) = u sur x, v sur z
  const r = uvDeFace([120, 4, 80], 2, 0, 80)
  assert.deepEqual(r, { echange: false, repeatU: 1.5, repeatV: 1 })
  assert.deepEqual(transformerUV(1, 1, r), [1.5, 1])
  // pied debout 5 x 70 x 5 (scène : 5, 70, 5), grain vertical (y), face +x (index 0 : u sur z, v sur y) : échange
  const p = uvDeFace([5, 70, 5], 0, 1, 100)
  assert.deepEqual(p, { echange: true, repeatU: 0.05, repeatV: 0.7 })
  assert.deepEqual(transformerUV(1, 1, p), [0.7, 0.05]) // u (grain) parcourt maintenant la hauteur du pied
})

test('le fil suit la longueur sur CHAQUE face de CHAQUE orientation (24 x 6 vérifications)', () => {
  // Boîte aux dimensions toutes différentes pour éviter toute ambiguïté
  const piece = { longueur: 70, largeur: 30, epaisseur: 10 }
  const grains = Object.fromEntries(FACES.map((f) => [f, 'Grain fluide']))
  let verifiees = 0
  for (const orientation of toutesLesOrientations()) {
    const [ex, ey, ez] = encombrement({ ...piece, orientation })
    const tailleScene = [ex, ez, ey]
    const g = creerGeometrie(tailleScene, orientation, grains)
    const pos = g.attributes.position
    const uv = g.attributes.uv
    const axeDuFil = axeGrain({ orientation })
    for (let f = 0; f < 6; f++) {
      const coords = (k, axe) => pos.getComponent(4 * f + k, axe)
      // pour chaque axe de la scène : combien u varie quand on se déplace le long de cet axe sur la face ?
      const variationU = [0, 1, 2].map((axe) => {
        const valeurs = [0, 1, 2, 3].map((k) => [coords(k, axe), uv.getX(4 * f + k)])
        const min = valeurs.reduce((a, b) => (b[0] < a[0] ? b : a)); const max = valeurs.reduce((a, b) => (b[0] > a[0] ? b : a))
        return Math.abs(max[0] - min[0]) < 1e-9 ? 0 : Math.abs(max[1] - min[1])
      })
      // la face contient l'axe du fil si sa normale n'est pas cet axe
      const normale = [0, 0, 1, 1, 2, 2][f]
      if (normale !== axeDuFil) {
        assert.ok(variationU[axeDuFil] > 1e-9, `face ${f} : u doit varier le long du fil`)
        assert.ok([0, 1, 2].filter((a) => a !== axeDuFil).every((a) => variationU[a] < 1e-9), `face ${f} : u ne doit pas varier en travers du fil`)
        // l'image se répète exactement tailleScene[axe du fil] / échelle fois dans le sens du fil
        assert.ok(Math.abs(variationU[axeDuFil] - tailleScene[axeDuFil] / 80) < 1e-9, `face ${f} : échelle`)
        verifiees++
      }
    }
  }
  assert.equal(verifiees, 24 * 4) // 4 faces sur 6 contiennent l'axe du fil
})

test('une face sans grain garde ses coordonnées de texture d\'origine', () => {
  const g = creerGeometrie([10, 20, 30], IDENTITE, { dessus: 'Grain rayé' })
  const f = [0, 1, 2, 3, 4, 5].find((i) => faceDeMateriau(IDENTITE, i) === 'dessus')
  const autre = (f + 2) % 6
  assert.ok([0, 1, 2, 3].every((k) => [0, 1].includes(g.attributes.uv.getX(4 * autre + k))))
})

test('règles : un grain ou une face inconnus sont refusés (RM7)', () => {
  const base = { ...table.pieces[0], id: 'x', nom: 'p' }
  assert.deepEqual(validerPiece({ ...base, faces: { dessus: 'Teinte miel' }, grains: { dessus: 'Grain serré' } }), [])
  assert.deepEqual(validerPiece({ ...base, grains: { dessus: 'Grain doré' } }).map((e) => e.regle), ['RM7'])
  assert.deepEqual(validerPiece({ ...base, grains: { toit: 'Grain serré' } }).map((e) => e.regle), ['RM7'])
  assert.deepEqual(validerPiece(base), []) // les fichiers sans grain (anciens) restent valides
})

test('peindre avec un grain : toute la pièce, une face, ou sans grain ; retirer enlève tout', () => {
  S().chargerMeuble(table)
  S().choisirTeinte('Teinte miel')
  assert.equal(S().grainActif, 'Grain fluide') // grain proposé par défaut
  S().choisirGrain('Grain serré'); S().peindrePiece('plateau', 'Teinte miel')
  let p = S().meuble.pieces[0]
  assert.equal(Object.keys(p.faces).length, 6); assert.ok(FACES.every((f) => p.grains[f] === 'Grain serré'))
  S().choisirGrain('Grain rayé'); S().peindreFace('plateau', 'dessus', 'Teinte cacao')
  p = S().meuble.pieces[0]
  assert.equal(p.faces.dessus, 'Teinte cacao'); assert.equal(p.grains.dessus, 'Grain rayé'); assert.equal(p.grains.dessous, 'Grain serré')
  S().choisirGrain(null); S().peindreFace('plateau', 'dessous', 'Teinte sable') // teinte unie : l'ancien grain de la face disparaît
  p = S().meuble.pieces[0]
  assert.equal(p.faces.dessous, 'Teinte sable'); assert.equal(p.grains.dessous, undefined)
  S().peindrePiece('plateau', null)
  p = S().meuble.pieces[0]; assert.deepEqual(p.faces, {}); assert.deepEqual(p.grains, {})
  assert.equal(S().peindreFace('plateau', 'dessus', 'Teinte rose').ok, false) // teinte inconnue : refusée comme avant
})

test('le grain suit la pièce : duplication, enregistrement et réouverture', async () => {
  S().chargerMeuble(table); S().choisirGrain('Grain à yeux'); S().peindrePiece('pied1', 'Teinte noisette')
  const copie = S().dupliquerPiece('pied1')
  assert.equal(S().meuble.pieces.find((p) => p.id === copie.id).grains.dessus, 'Grain à yeux')
  const rouvert = await lireFichier({ text: async () => serialiser(S().meuble) })
  assert.ok(rouvert.ok)
  assert.deepEqual(rouvert.meuble.pieces, S().meuble.pieces)
  assert.equal(rouvert.meuble.pieces[1].grains.gauche, 'Grain à yeux')
  // un fichier enregistré avec un grain inconnu est refusé à l'ouverture
  const mauvais = JSON.parse(serialiser(S().meuble)); mauvais.pieces[1].grains.dessus = 'Grain inventé'
  assert.equal((await lireFichier({ text: async () => JSON.stringify(mauvais) })).ok, false)
})