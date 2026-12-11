// Une pièce dans la scène : une boîte alignée sur les axes, dessinée depuis les données du store.
// La scène ne stocke rien : elle se redessine à chaque changement du meuble.
import { Edges } from '@react-three/drei'
import { TEINTES } from '../domain/constants.js'
import { encombrement, modeleVersScene } from '../domain/geometry.js'
import { faceDeMateriau } from '../domain/faces.js'
import { useStore } from '../store/useStore.js'
import { pieceAvecApercu } from './apercu.js'

const COULEUR_BRUTE = '#d8c7a8' // face sans teinte
const couleurDeTeinte = Object.fromEntries(TEINTES.map((t) => [t.nom, t.couleur]))

export default function PieceMesh({ piece: pieceStockee, selectionnee, chevauche = false }) {
  // Pendant un glissement (déplacement ou redimensionnement), la pièce est dessinée d'après l'aperçu
  const apercu = useStore((s) => (s.apercu && s.apercu.id === pieceStockee.id ? s.apercu : null))
  const piece = pieceAvecApercu(pieceStockee, apercu)
  const position = piece.position

  // Boîte dans le repère du modèle (coin minimal + encombrement), puis conversion en repère de la scène
  const t = encombrement(piece)
  const centre = modeleVersScene([position.x + t[0] / 2, position.y + t[1] / 2, position.z + t[2] / 2])
  const tailleScene = [t[0], t[2], t[1]] // scène : x = X, y = Z, z = Y

  // Un clic sur une face fait trois choses selon le mode : peindre cette face, coller la pièce sélectionnée contre elle,
  // ou simplement sélectionner la pièce. e.face.materialIndex dit quelle face de la boîte a été touchée.
  const cliquer = (e) => {
    if (e.delta > 4) return // un glissement de la souris (rotation de la vue) n'est pas un clic
    e.stopPropagation()
    const etat = useStore.getState()
    if (etat.outil === 'points' || etat.outil === 'rectangle') return // la souris sert alors à relier ou à dessiner (brancherPoints.js, brancherRectangle.js)
    const materiau = e.face?.materialIndex
    if (etat.mode === 'peindre' && materiau !== undefined) return etat.peindreFaceCliquee(piece.id, materiau)
    if (etat.mode === 'coller') {
      if (etat.selectionId === piece.id) return // on ne colle pas une pièce contre elle-même
      if (materiau !== undefined) return etat.collerContreFace(etat.selectionId, piece.id, materiau)
    }
    etat.selectionner(piece.id)
  }

  return (
    <mesh position={centre} onClick={cliquer}>
      <boxGeometry args={tailleScene} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <meshStandardMaterial
          key={i}
          attach={`material-${i}`}
          color={couleurDeTeinte[piece.faces?.[faceDeMateriau(piece.orientation, i)]] ?? COULEUR_BRUTE}
          emissive={selectionnee ? '#5a3a10' : chevauche ? '#4a1010' : '#000000'}
        />
      ))}
      {/* contour rouge : chevauchement (F-22) ; orange : pièce sélectionnée */}
      <Edges color={chevauche ? '#e5484d' : selectionnee ? '#ffb347' : '#4a3f33'} />
    </mesh>
  )
}