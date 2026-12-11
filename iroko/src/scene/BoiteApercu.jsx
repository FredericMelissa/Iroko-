// Boîte translucide qui montre le rectangle (à plat) ou la pièce en cours de tracé. min et max : repère du modèle.
import { Edges } from '@react-three/drei'
import { modeleVersScene } from '../domain/geometry.js'

export default function BoiteApercu({ min, max }) {
  const centre = modeleVersScene([0, 1, 2].map((i) => (min[i] + max[i]) / 2))
  const tailleScene = [max[0] - min[0], max[2] - min[2], max[1] - min[1]] // scène : x = X, y = Z, z = Y
  return (
    <mesh position={centre} renderOrder={900}>
      <boxGeometry args={tailleScene} />
      <meshBasicMaterial color="#4da3ff" transparent opacity={0.35} depthWrite={false} />
      <Edges color="#4da3ff" />
    </mesh>
  )
}