// Branchement de la souris pour l'outil « Relier par points » (étape B). Sans React : testable avec un faux élément.
// Mouvement : on cherche le point d'accroche le plus proche, et si un point est déjà saisi, on aperçoit la pièce reliée.
// Clic : 1er clic = saisir un point de la pièce sélectionnée ; 2e clic = relier à un point d'une autre pièce.
import { Vector3 } from 'three'
import { useStore } from '../store/useStore.js'
import { modeleVersScene } from '../domain/geometry.js'
import { pointsDePiece, pointLePlusProche, positionApresLiaison } from '../domain/points.js'

export function installerOutilPoints({ element, camera, surCandidat }) {
  const rect = () => element.getBoundingClientRect()
  const projeter = (p) => {
    const v = new Vector3(...modeleVersScene(p)).project(camera)
    if (v.z > 1) return null // derrière la caméra
    const r = rect()
    return [((v.x + 1) / 2) * r.width, ((1 - v.y) / 2) * r.height]
  }
  const curseurDe = (ev) => {
    const r = rect()
    return [ev.clientX - r.left, ev.clientY - r.top]
  }
  // Avant la saisie : les points de la pièce sélectionnée ; après : ceux des autres pièces
  const chercher = (ev) => {
    const etat = useStore.getState()
    const selection = etat.meuble.pieces.find((p) => p.id === etat.selectionId)
    const points = etat.grab
      ? etat.meuble.pieces.filter((p) => p.id !== etat.selectionId).flatMap(pointsDePiece)
      : selection ? pointsDePiece(selection) : []
    return pointLePlusProche({ points, curseur: curseurDe(ev), projeter })
  }

  let appui = null
  const bouger = (ev) => {
    const candidat = chercher(ev)
    surCandidat(candidat)
    const etat = useStore.getState()
    const selection = etat.meuble.pieces.find((p) => p.id === etat.selectionId)
    if (etat.grab && candidat && selection) {
      etat.definirApercu({ id: selection.id, position: positionApresLiaison(selection, etat.grab.position, candidat.position) })
    } else if (etat.apercu) {
      etat.definirApercu(null)
    }
  }
  const presser = (ev) => {
    appui = [ev.clientX, ev.clientY]
  }
  const cliquer = (ev) => {
    if (appui && Math.hypot(ev.clientX - appui[0], ev.clientY - appui[1]) > 4) return // glissement : rotation de la vue
    const candidat = chercher(ev)
    const etat = useStore.getState()
    if (!candidat) return
    if (etat.grab) etat.relierParPoints(candidat)
    else etat.saisirPoint(candidat)
    surCandidat(null)
  }
  const toucher = (ev) => {
    if (ev.key === 'Escape') useStore.getState().annulerSaisie()
  }

  element.addEventListener('pointermove', bouger)
  element.addEventListener('pointerdown', presser)
  element.addEventListener('click', cliquer)
  globalThis.window?.addEventListener('keydown', toucher)
  return () => {
    element.removeEventListener('pointermove', bouger)
    element.removeEventListener('pointerdown', presser)
    element.removeEventListener('click', cliquer)
    globalThis.window?.removeEventListener('keydown', toucher)
  }
}