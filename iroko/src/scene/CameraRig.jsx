// Vues standard (F-09) et bouton Recentrer (F-24). Ne dessine rien : il pilote la caméra et ses contrôles.
import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { Vector3 } from 'three'
import { useStore } from '../store/useStore.js'
import { boite, modeleVersScene } from '../domain/geometry.js'
import { commandesCamera } from './commandesCamera.js'

// Direction, dans le repère du modèle, dans laquelle on place la caméra par rapport au meuble
const DIRECTIONS = {
  face: [0, -1, 0], // on regarde le meuble depuis l'avant (côté -Y)
  dessus: [0, 0, 1],
  dessous: [0, 0, -1],
  gauche: [-1, 0, 0],
  droite: [1, 0, 0],
}

export default function CameraRig() {
  const camera = useThree((s) => s.camera)
  const controls = useThree((s) => s.controls) // disponible grâce à <OrbitControls makeDefault />

  useEffect(() => {
    if (!controls) return

    // On garde la distance actuelle au point visé et on change seulement la direction
    commandesCamera.vue = (nom) => {
      const dir = DIRECTIONS[nom]
      if (!dir) return
      const distance = camera.position.distanceTo(controls.target)
      const [x, y, z] = modeleVersScene(dir)
      camera.position.copy(controls.target).add(new Vector3(x, y, z).multiplyScalar(distance))
      controls.update()
    }

    // Cadre l'ensemble du meuble : on vise le centre de la boîte qui contient toutes les pièces,
    // et on recule assez pour que la sphère qui l'entoure tienne dans le champ de vision
    commandesCamera.recentrer = () => {
      const pieces = useStore.getState().meuble.pieces
      let centre = [60, 40, 35]
      let rayon = 90
      if (pieces.length > 0) {
        const min = [Infinity, Infinity, Infinity]
        const max = [-Infinity, -Infinity, -Infinity]
        for (const p of pieces) {
          const b = boite(p)
          for (let i = 0; i < 3; i++) {
            min[i] = Math.min(min[i], b.min[i])
            max[i] = Math.max(max[i], b.max[i])
          }
        }
        centre = min.map((v, i) => (v + max[i]) / 2)
        rayon = Math.hypot(max[0] - min[0], max[1] - min[1], max[2] - min[2]) / 2
      }
      const cible = new Vector3(...modeleVersScene(centre))
      const dir = camera.position.clone().sub(controls.target)
      if (dir.lengthSq() === 0) dir.set(0.6, 0.5, 0.7)
      dir.normalize()
      const distance = Math.max((rayon / Math.sin((camera.fov * Math.PI) / 360)) * 1.15, 30)
      controls.target.copy(cible)
      camera.position.copy(cible).add(dir.multiplyScalar(distance))
      controls.update()
    }

    return () => {
      commandesCamera.vue = () => {}
      commandesCamera.recentrer = () => {}
    }
  }, [camera, controls])

  return null
}