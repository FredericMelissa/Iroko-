// Outil Rectangle : curseur d'accroche, aperçu du rectangle puis de la pièce, et étiquette de mesure (étape C).
// Le calcul est dans domain/dessin.js ; la souris et le clavier sont gérés par brancherRectangle.js.
import { useEffect, useState } from 'react'
import { useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { modeleVersScene } from '../domain/geometry.js'
import { installerOutilRectangle } from './brancherRectangle.js'
import BoiteApercu from './BoiteApercu.jsx'

const COULEURS = { extremite: '#2ecc71', milieu: '#1abc9c' } // comme l'outil « Relier par points »

export default function OutilRectangle() {
  const camera = useThree((s) => s.camera)
  const gl = useThree((s) => s.gl)
  const [apercu, setApercu] = useState(null)

  useEffect(
    () => installerOutilRectangle({ element: gl.domElement, camera, surApercu: setApercu }),
    [camera, gl]
  )

  if (!apercu) return null
  return (
    <group>
      {apercu.curseur && (
        <mesh position={modeleVersScene(apercu.curseur)} renderOrder={1000}>
          <sphereGeometry args={[2.4, 16, 16]} />
          <meshBasicMaterial color={COULEURS[apercu.snapType] ?? '#ffffff'} depthTest={false} />
        </mesh>
      )}
      {apercu.boite && <BoiteApercu min={apercu.boite.min} max={apercu.boite.max} />}
      {apercu.etiquette && apercu.ancre && (
        <Html position={modeleVersScene(apercu.ancre)} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
          <div className="etiquette-dessin">{apercu.etiquette}</div>
        </Html>
      )}
    </group>
  )
}