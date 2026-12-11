// Branchement de la souris et du clavier pour l'outil Rectangle (étape C). Sans React : testable avec un faux élément.
// Trois étapes, comme dans SketchUp : 1er coin → 2e coin (rectangle à plat) → épaisseur (la pièce est créée).
// À chaque étape on peut aussi taper la valeur (« 120x80 » puis Entrée, puis « 4 » puis Entrée).
import { Raycaster, Vector2, Vector3 } from 'three'
import { useStore } from '../store/useStore.js'
import { modeleVersScene, sceneVersModele } from '../domain/geometry.js'
import { pointsDePiece, pointLePlusProche } from '../domain/points.js'
import { parametreSurAxe } from '../domain/snap.js'
import {
  planSousCurseur, intersectionRayonPlan, coordsPlan, pointDepuisPlan, coin2Libre, coin2Saisi, lireSaisie,
  aimanterExtrusion, arrondirAuPas, boiteApercu,
} from '../domain/dessin.js'

const cm = (n) => String(Math.round(n * 100) / 100).replace('.', ',')

export function installerOutilRectangle({ element, camera, surApercu, fenetre = globalThis.window }) {
  const raycaster = new Raycaster()
  const rect = () => element.getBoundingClientRect()
  const projeter = (p) => {
    const v = new Vector3(...modeleVersScene(p)).project(camera)
    if (v.z > 1) return null
    const r = rect()
    return [((v.x + 1) / 2) * r.width, ((1 - v.y) / 2) * r.height]
  }
  const rayonModele = (ev) => {
    const r = rect()
    raycaster.setFromCamera(new Vector2(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1), camera)
    // le repère de la scène (Y vertical) et celui du modèle (Z vertical) sont liés par une transformation linéaire
    return { origine: sceneVersModele(raycaster.ray.origin.toArray()), direction: sceneVersModele(raycaster.ray.direction.toArray()) }
  }

  let derniere = null // dernier événement souris (pour recalculer quand on tape au clavier)
  let saisie = ''
  let appui = null
  let sens = [1, 1] // sens du rectangle (quadrant de la souris), mémorisé pour la saisie au clavier
  let signeEpaisseur = 0 // sens de l'extrusion indiqué par la souris (0 = pas encore connu)
  let aBouge = false // la souris a-t-elle bougé depuis la dernière étape validée ? Sinon sa position est périmée

  // Calcule ce que montre l'écran et ce que ferait un clic ou la touche Entrée, à partir de l'état courant
  const calculer = () => {
    if (!derniere) return { apercu: null, clic: null }
    const etat = useStore.getState()
    const { pieces } = etat.meuble
    const { origine, direction } = rayonModele(derniere)
    const r = rect()
    const curseurPx = [derniere.clientX - r.left, derniere.clientY - r.top]
    const candidat = pointLePlusProche({ points: pieces.flatMap(pointsDePiece), curseur: curseurPx, projeter })
    const dessin = etat.dessin
    const snapType = candidat ? candidat.type : null

    // ---- Étape 1 : choisir le plan et le premier coin
    if (!dessin) {
      const plan = planSousCurseur(origine, direction, pieces)
      if (!plan) return { apercu: { curseur: null }, clic: null }
      const coin = candidat ? coordsPlan(plan, candidat.position)
        : (() => { const p = intersectionRayonPlan(origine, direction, plan); return p ? coordsPlan(plan, p).map((x) => arrondirAuPas(x, etat.pas)) : null })()
      if (!coin) return { apercu: { curseur: null }, clic: null }
      return {
        apercu: { curseur: candidat ? candidat.position : pointDepuisPlan(plan, coin), snapType, boite: null, etiquette: saisie ? `${saisie}▌` : null, ancre: pointDepuisPlan(plan, coin) },
        clic: { etape: 1, plan, coin },
      }
    }

    // ---- Étape 2 : deuxième coin (rectangle à plat)
    if (!dessin.coin2) {
      const { plan, coin1 } = dessin
      const p = intersectionRayonPlan(origine, direction, plan)
      const brut = p ? coordsPlan(plan, p) : null
      if (brut) sens = [brut[0] - coin1[0] < 0 ? -1 : 1, brut[1] - coin1[1] < 0 ? -1 : 1]
      let coin2 = candidat ? coordsPlan(plan, candidat.position) : brut ? coin2Libre(coin1, brut, etat.pas) : null
      const tapees = saisie ? lireSaisie(saisie) : null
      if (tapees && tapees.length === 2) coin2 = coin2Saisi(coin1, tapees, sens)
      if (!coin2) return { apercu: { curseur: null }, clic: null }
      const dim = [Math.abs(coin2[0] - coin1[0]), Math.abs(coin2[1] - coin1[1])]
      const valide = dim[0] >= 0.1 && dim[1] >= 0.1
      return {
        apercu: {
          curseur: candidat ? candidat.position : pointDepuisPlan(plan, coin2), snapType,
          boite: valide ? boiteApercu({ plan, coin1, coin2 }) : null,
          etiquette: saisie ? `${saisie}▌` : `${cm(dim[0])} × ${cm(dim[1])} cm`,
          ancre: pointDepuisPlan(plan, coin2),
        },
        clic: { etape: 2, coin2 },
      }
    }

    // ---- Étape 3 : épaisseur (la souris suit l'axe du plan, qui passe par le deuxième coin)
    const { plan, coin1, coin2 } = dessin
    const k = plan.axe
    const unite = [0, 0, 0]
    unite[k] = 1
    const pointAxe = modeleVersScene(pointDepuisPlan(plan, coin2))
    raycaster.setFromCamera(new Vector2(((derniere.clientX - r.left) / r.width) * 2 - 1, -((derniere.clientY - r.top) / r.height) * 2 + 1), camera)
    const t = parametreSurAxe(raycaster.ray.origin.toArray(), raycaster.ray.direction.toArray(), pointAxe, modeleVersScene(unite))
    let distance = 0 // tant que la souris n'a pas bougé à cette étape, l'aperçu reste à plat
    if (aBouge) {
      distance = t === null ? null : arrondirAuPas(t, etat.pas)
      if (distance !== null && etat.aimantation) {
        const face = aimanterExtrusion({ plan, rectangle: [coin1, coin2], valeur: plan.valeur + distance, pieces })
        distance = Math.round((face - plan.valeur) * 1e4) / 1e4
      }
      // le sens de la souris n'est retenu que s'il est net (au moins 2 pas) : sinon on extrude vers l'extérieur de la surface
      if (distance !== null && Math.abs(distance) >= Math.max(2, 2 * etat.pas)) signeEpaisseur = distance < 0 ? -1 : 1
    }
    const tapees = saisie ? lireSaisie(saisie) : null
    if (tapees && tapees.length === 1) {
      const sensTape = /^\s*-/.test(saisie) ? -1 : signeEpaisseur || plan.signe // sans signe : on garde le sens de la souris, sinon vers l'extérieur
      distance = sensTape * Math.abs(tapees[0])
    }
    if (distance === null) return { apercu: { curseur: null, boite: boiteApercu({ plan, coin1, coin2 }) }, clic: null }
    return {
      apercu: {
        curseur: null,
        boite: boiteApercu({ plan, coin1, coin2, distance }),
        etiquette: saisie ? `${saisie}▌` : `épaisseur ${cm(Math.abs(distance))} cm`,
        ancre: pointDepuisPlan({ ...plan, valeur: plan.valeur + distance / 2 }, coin2),
      },
      clic: { etape: 3, distance },
    }
  }

  const rafraichir = () => {
    const { apercu } = calculer()
    surApercu(apercu)
  }
  const valider = (action) => {
    const etat = useStore.getState()
    if (action.etape === 1) etat.commencerRectangle(action.plan, action.coin)
    else if (action.etape === 2) etat.fixerRectangle(action.coin2)
    else etat.terminerPiece(action.distance)
    saisie = ''
    signeEpaisseur = 0
    aBouge = false
    rafraichir()
  }

  const bouger = (ev) => {
    derniere = ev
    aBouge = true
    rafraichir()
  }
  const presser = (ev) => {
    appui = [ev.clientX, ev.clientY]
  }
  const cliquer = (ev) => {
    if (appui && Math.hypot(ev.clientX - appui[0], ev.clientY - appui[1]) > 4) return // glissement : rotation de la vue
    derniere = ev
    aBouge = true // un clic à cet endroit est un choix : sa position compte
    const { clic } = calculer()
    if (clic) valider(clic)
  }
  const toucher = (ev) => {
    const cible = ev.target
    if (cible && ['INPUT', 'TEXTAREA'].includes(cible.tagName)) return // on ne vole pas la frappe d'un champ du panneau
    const etat = useStore.getState()
    if (ev.key === 'Escape') {
      if (saisie) saisie = ''
      else etat.annulerDessin()
      rafraichir()
      return
    }
    if (!etat.dessin) return // la saisie au clavier n'a de sens qu'une fois le premier coin posé
    if (ev.key === 'Enter') {
      const nombres = lireSaisie(saisie)
      if (!nombres) return etat.notifier('erreur', 'Tape une dimension, par exemple 120x80 pour le rectangle, puis 4 pour l\'épaisseur.')
      const attendu = etat.dessin.coin2 ? 1 : 2
      if (nombres.length !== attendu) {
        return etat.notifier('erreur', attendu === 2 ? 'Tape deux dimensions, par exemple 120x80.' : 'Tape une seule valeur : l\'épaisseur, par exemple 4.')
      }
      const { clic } = calculer()
      if (clic) valider(clic)
      return
    }
    if (ev.key === 'Backspace') saisie = saisie.slice(0, -1)
    else if (ev.key.length === 1 && /[0-9.,;x×\- ]/i.test(ev.key)) saisie += ev.key
    else return
    ev.preventDefault?.()
    rafraichir()
  }

  element.addEventListener('pointermove', bouger)
  element.addEventListener('pointerdown', presser)
  element.addEventListener('click', cliquer)
  fenetre?.addEventListener('keydown', toucher)
  return () => {
    element.removeEventListener('pointermove', bouger)
    element.removeEventListener('pointerdown', presser)
    element.removeEventListener('click', cliquer)
    fenetre?.removeEventListener('keydown', toucher)
  }
}