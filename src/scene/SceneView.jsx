// Vue 3D : caméra orbitale (toutes les directions, y compris par en dessous), grille, axes, pièces et poignées.
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useStore } from '../store/useStore.js'
import { useChevauchements } from '../store/useChevauchements.js'
import { useTheme } from '../ui/theme.js'
import Axes from './Axes.jsx'
import PieceMesh from './PieceMesh.jsx'
import CameraRig from './CameraRig.jsx'
import Poignees from './Poignees.jsx'
import PoigneesFaces from './PoigneesFaces.jsx'
import CotesPiece from './CotesPiece.jsx'
import OutilPoints from './OutilPoints.jsx'
import OutilRectangle from './OutilRectangle.jsx'

// Fond et grille de la scène selon le thème
const FOND = { sombre: '#16191e', clair: '#e9e5dd' }
const GRILLE = { sombre: ['#4a5160', '#2c313b'], clair: ['#a9a398', '#cfc9bd'] }

export default function SceneView() {
  const theme = useTheme((s) => s.theme)
  const pieces = useStore((s) => s.meuble.pieces)
  const selectionId = useStore((s) => s.selectionId)
  const selectionner = useStore((s) => s.selectionner)
  const { ids: enChevauchement } = useChevauchements()
  const outil = useStore((s) => s.outil)
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        camera={{ position: [200, 150, 240], fov: 45, near: 1, far: 5000 }}
        onPointerMissed={() => outil !== 'points' && outil !== 'rectangle' && selectionner(null)} // clic dans le vide : désélection (sauf pour relier ou dessiner)
      >
        <color attach="background" args={[FOND[theme]]} />

        {/* Deux lumières directionnelles opposées : le dessous des pièces reste visible (F-07) */}
        <ambientLight intensity={0.7} />
        <directionalLight position={[200, 400, 300]} intensity={1.1} />
        <directionalLight position={[-200, -300, -200]} intensity={0.6} />

        {/* Grille faite de lignes seulement : elle ne masque rien vue de dessous (F-08) */}
        <gridHelper key={theme} args={[400, 40, ...GRILLE[theme]]} />
        <Axes />
        {outil === 'deplacer' && <Poignees />}
        {outil === 'dimensionner' && <PoigneesFaces />}
        {outil === 'points' && <OutilPoints />}
        {outil === 'rectangle' && <OutilRectangle />}
        {(outil === 'deplacer' || outil === 'dimensionner') && <CotesPiece />}

        {pieces.map((p) => (
          <PieceMesh key={p.id} piece={p} selectionnee={p.id === selectionId} chevauche={enChevauchement.has(p.id)} />
        ))}

        {/* makeDefault : les boutons de vues standard retrouvent ces contrôles */}
        <OrbitControls makeDefault target={[60, 35, -40]} maxDistance={2000} />
        <CameraRig />
      </Canvas>
    </div>
  )
}