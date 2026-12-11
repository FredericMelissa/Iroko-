// Outil « Relier par points » : repères visuels (points d'accroche) et branchement de la souris.
// Le calcul est dans domain/points.js ; la souris est gérée par brancherPoints.js.
import { useEffect, useState } from 'react'
import { useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { useStore } from '../store/useStore.js'
import { modeleVersScene } from '../domain/geometry.js'
import { pointsDePiece } from '../domain/points.js'
import { installerOutilPoints } from './brancherPoints.js'

const COULEURS = { extremite: '#2ecc71', milieu: '#1abc9c' } // comme dans SketchUp : extrémité verte, milieu turquoise
const LIBELLES = { extremite: 'Extrémité', milieu: 'Milieu' }

export default function OutilPoints() {
  const camera = useThree((s) => s.camera)
  const gl = useThree((s) => s.gl)
  const selection = useStore((s) => s.meuble.pieces.find((p) => p.id === s.selectionId))
  const grab = useStore((s) => s.grab)
  const [candidat, setCandidat] = useState(null)

  useEffect(
    () => installerOutilPoints({ element: gl.domElement, camera, surCandidat: setCandidat }),
    [camera, gl]
  )

  // Avant la saisie, on montre discrètement les points que l'on peut saisir sur la pièce sélectionnée
  const saisissables = selection && !grab ? pointsDePiece(selection) : []

  return (
    <group>
      {saisissables.map((p, i) => (
        <mesh key={i} position={modeleVersScene(p.position)} renderOrder={998}>
          <sphereGeometry args={[1.2, 10, 10]} />
          <meshBasicMaterial color="#ffffff" depthTest={false} transparent opacity={0.55} />
        </mesh>
      ))}

      {candidat && (
        <group position={modeleVersScene(candidat.position)}>
          <mesh renderOrder={1000}>
            <sphereGeometry args={[2.6, 16, 16]} />
            <meshBasicMaterial color={COULEURS[candidat.type]} depthTest={false} />
          </mesh>
          {/* l'étiquette est décalée pour ne pas se trouver sous le curseur */}
          <Html zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
            <div className="etiquette-point" style={{ borderColor: COULEURS[candidat.type] }}>
              {LIBELLES[candidat.type]}
            </div>
          </Html>
        </group>
      )}
    </group>
  )
}