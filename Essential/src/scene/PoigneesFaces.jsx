// Tirer/pousser une face (étape A) : six petits cubes sur les faces de la pièce sélectionnée, aux couleurs des axes.
// Glisser un cube change la dimension de la pièce sur cet axe. Comme pour les flèches de déplacement, seul un aperçu
// est dessiné pendant le glissement : le store n'est modifié qu'au relâchement (une seule action dans l'historique).
import { Raycaster, Vector2 } from 'three'
import { useThree } from '@react-three/fiber'
import { useStore } from '../store/useStore.js'
import { boite, modeleVersScene } from '../domain/geometry.js'
import { parametreSurAxe } from '../domain/snap.js'
import { redimensionnerParGlissement } from '../domain/dimensions.js'
import { pieceAvecApercu } from './apercu.js'

const COULEURS = ['#e03b3b', '#3fb34f', '#3b6fe0'] // X, Y, Z
const COTES = ['min', 'max']
const TAILLE = 7 // cm : côté d'un cube
const DEPASSEMENT = 4 // cm : le cube est posé juste devant la face

export default function PoigneesFaces() {
  const pieceStockee = useStore((s) => s.meuble.pieces.find((p) => p.id === s.selectionId))
  const apercu = useStore((s) => s.apercu)
  const camera = useThree((s) => s.camera)
  const gl = useThree((s) => s.gl)
  const controls = useThree((s) => s.controls)

  if (!pieceStockee) return null
  const piece = pieceAvecApercu(pieceStockee, apercu)
  const { min, max } = boite(piece)
  const centre = [0, 1, 2].map((i) => (min[i] + max[i]) / 2)

  const commencer = (k, cote) => (e) => {
    e.stopPropagation()
    const depart = pieceStockee // la pièce telle qu'elle est au début du glissement
    const bd = boite(depart)
    const unite = [0, 0, 0]
    unite[k] = 1
    const direction = modeleVersScene(unite)
    const pointModele = [0, 1, 2].map((i) => (bd.min[i] + bd.max[i]) / 2)
    pointModele[k] = cote === 'max' ? bd.max[k] : bd.min[k]
    const pointAxe = modeleVersScene(pointModele) // la droite suivie par la souris passe par le centre de la face

    const raycaster = new Raycaster()
    const parametre = (ev) => {
      const r = gl.domElement.getBoundingClientRect()
      raycaster.setFromCamera(
        new Vector2(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1),
        camera
      )
      return parametreSurAxe(raycaster.ray.origin.toArray(), raycaster.ray.direction.toArray(), pointAxe, direction)
    }

    const t0 = parametre(e.nativeEvent)
    if (t0 === null) return
    if (controls) controls.enabled = false // la souris dimensionne la pièce, pas la caméra

    let derniere = null
    const deplacer = (ev) => {
      const t = parametre(ev)
      if (t === null) return
      const etat = useStore.getState()
      derniere = redimensionnerParGlissement({
        piece: depart, k, cote, delta: t - t0, pas: etat.pas, aimantation: etat.aimantation, autres: etat.meuble.pieces,
      })
      const { position, ...dimensions } = derniere
      etat.definirApercu({ id: depart.id, position: position ?? depart.position, dimensions })
    }
    const terminer = () => {
      window.removeEventListener('pointermove', deplacer)
      window.removeEventListener('pointerup', terminer)
      window.removeEventListener('pointercancel', terminer)
      if (controls) controls.enabled = true
      const etat = useStore.getState()
      if (derniere) etat.modifierPiece(depart.id, derniere) // une seule action dans l'historique
      etat.definirApercu(null)
    }
    window.addEventListener('pointermove', deplacer)
    window.addEventListener('pointerup', terminer)
    window.addEventListener('pointercancel', terminer)
  }

  return (
    <group>
      {[0, 1, 2].flatMap((k) =>
        COTES.map((cote) => {
          const position = [...centre]
          position[k] = cote === 'max' ? max[k] + DEPASSEMENT : min[k] - DEPASSEMENT
          return (
            <mesh key={`${k}-${cote}`} position={modeleVersScene(position)} renderOrder={999} onPointerDown={commencer(k, cote)}>
              <boxGeometry args={[TAILLE, TAILLE, TAILLE]} />
              <meshBasicMaterial color={COULEURS[k]} depthTest={false} transparent />
            </mesh>
          )
        })
      )}
    </group>
  )
}