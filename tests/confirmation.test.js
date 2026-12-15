// Tests de la boîte de confirmation : la promesse renvoie true / false selon la réponse, et une seule boîte reste ouverte.
import test from 'node:test'
import assert from 'node:assert/strict'
import { useConfirmation, demanderConfirmation } from '../src/store/useConfirmation.js'

test('confirmer renvoie true et ferme la boîte', async () => {
  const p = demanderConfirmation({ titre: 'T', message: 'M' })
  assert.equal(useConfirmation.getState().demande.titre, 'T')
  useConfirmation.getState().repondre(true)
  assert.equal(await p, true)
  assert.equal(useConfirmation.getState().demande, null)
})

test('annuler renvoie false', async () => {
  const p = demanderConfirmation({ titre: 'T', message: 'M', danger: true })
  assert.equal(useConfirmation.getState().demande.danger, true)
  useConfirmation.getState().repondre(false)
  assert.equal(await p, false)
})

test('une nouvelle demande annule celle qui est encore ouverte', async () => {
  const premiere = demanderConfirmation({ titre: 'A', message: 'M' })
  const seconde = demanderConfirmation({ titre: 'B', message: 'M' })
  assert.equal(await premiere, false)
  assert.equal(useConfirmation.getState().demande.titre, 'B')
  useConfirmation.getState().repondre(true)
  assert.equal(await seconde, true)
})

test('les textes de boutons ont des valeurs par défaut', () => {
  demanderConfirmation({ titre: 'T', message: 'M' })
  const d = useConfirmation.getState().demande
  assert.equal(d.confirmer, 'Confirmer')
  assert.equal(d.annuler, 'Annuler')
  useConfirmation.getState().repondre(false)
})
