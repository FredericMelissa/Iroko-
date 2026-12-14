// Poignées de déplacement (F-05) : trois flèches sur la pièce sélectionnée, aux couleurs des axes (X rouge, Y vert, Z bleu).
// Pendant le glissement, seul un aperçu est dessiné ; le store n'est modifié qu'au relâchement de la souris,
// donc l'historique (annuler / rétablir) enregistre une seule action par déplacement.
import { Raycaster, Vector2 } from 'three'
import { useThree } from '@react-three/fiber'
import { useStore } from '../store/useStore.js'
import { encombrement, modeleVersScene } from '../domain/geometry.js'
import { indiceAxe, parametreSurAxe, positionPendantGlissement } from '../domain/snap.js'

// "rotation" couche la flèche (dessinée vers +Y de Three.js) dans la direction de l'axe, dans le repère de la scène
const AXES = [
  { axe: 'X', couleur: '#e03b3b', rotation: [0, 0, -Math.PI / 2] }, // X du modèle = X de la scène
  { axe: 'Y', couleur: '#3fb34f', rotation: [-Math.PI / 2, 0, 0] }, // Y du modèle = -Z de la scène
  { axe: 'Z', couleur: '#3b6fe0', rotation: [0, 0, 0] }, // Z du modèle = Y de la scène (vertical)
]
const DEPASSEMENT = 20 // cm de flèche visibles au-delà de la pièce

export default function Poignees() {
  const piece = useStore((s) => s.meuble.pieces.find((p) => p.id === s.selectionId))
  const apercu = useStore((s) => s.apercu)
  const camera = useThree((s) => s.camera)
  const gl = useThree((s) => s.gl)
  const controls = useThree((s) => s.controls)

  if (!piece) return null

  const position = apercu && apercu.id === piece.id ? apercu.position : piece.position
  const taille = encombrement(piece)
  const centre = modeleVersScene([
    position.x + taille[0] / 2,
    position.y + taille[1] / 2,
    position.z + taille[2] / 2,
  ])

  // Début d'un glissement le long de l'axe donné
  const commencer = (axe) => (e) => {
    e.stopPropagation()
    const depart = piece // la pièce telle qu'elle est au début du glissement
    const unite = [0, 0, 0]
    unite[indiceAxe(axe)] = 1
    const direction = modeleVersScene(unite) // direction de l'axe dans la scène
    const pointAxe = centre

    // Rayon issu de la souris, dans la scène
    const raycaster = new Raycaster()
    const rayon = (ev) => {
      const r = gl.domElement.getBoundingClientRect()
      const pointeur = new Vector2(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1)
      raycaster.setFromCamera(pointeur, camera)
      return raycaster.ray
    }
    const parametre = (ev) => {
      const r = rayon(ev)
      return parametreSurAxe(r.origin.toArray(), r.direction.toArray(), pointAxe, direction)
    }

    const t0 = parametre(e.nativeEvent)
    if (t0 === null) return
    if (controls) controls.enabled = false // la souris déplace la pièce, pas la caméra

    let derniere = depart.position
    const deplacer = (ev) => {
      const t = parametre(ev)
      if (t === null) return
      const etat = useStore.getState()
      derniere = positionPendantGlissement({
        piece: depart,
        axe,
        delta: t - t0,
        pas: etat.pas,
        aimantation: etat.aimantation,
        autres: etat.meuble.pieces,
      })
      etat.definirApercu({ id: depart.id, position: derniere })
    }
    const terminer = () => {
      window.removeEventListener('pointermove', deplacer)
      window.removeEventListener('pointerup', terminer)
      window.removeEventListener('pointercancel', terminer)
      if (controls) controls.enabled = true
      const etat = useStore.getState()
      const change = ['x', 'y', 'z'].some((c) => derniere[c] !== depart.position[c])
      if (change) etat.modifierPiece(depart.id, { position: derniere }) // une seule action dans l'historique
      etat.definirApercu(null)
    }
    window.addEventListener('pointermove', deplacer)
    window.addEventListener('pointerup', terminer)
    window.addEventListener('pointercancel', terminer)
  }

  return (
    <group position={centre}>
      {AXES.map(({ axe, couleur, rotation }) => {
        const longueur = taille[indiceAxe(axe)] / 2 + DEPASSEMENT
        return (
          <group key={axe} rotation={rotation}>
            {/* depthTest désactivé : les poignées restent visibles même quand elles sont dans la pièce */}
            <mesh position={[0, longueur / 2, 0]} renderOrder={999} onPointerDown={commencer(axe)}>
              <cylinderGeometry args={[1.5, 1.5, longueur, 12]} />
              <meshBasicMaterial color={couleur} depthTest={false} transparent />
            </mesh>
            <mesh position={[0, longueur + 5, 0]} renderOrder={999} onPointerDown={commencer(axe)}>
              <coneGeometry args={[4, 10, 16]} />
              <meshBasicMaterial color={couleur} depthTest={false} transparent />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}