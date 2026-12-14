// Une pièce dans la scène : une boîte alignée sur les axes, dessinée depuis les données du store.
// La scène ne stocke rien : elle se redessine à chaque changement du meuble.
import { useEffect, useMemo } from 'react'
import { Color } from 'three'
import { Edges } from '@react-three/drei'
import { TEINTES, GAIN_GRAIN } from '../domain/constants.js'
import { encombrement, modeleVersScene } from '../domain/geometry.js'
import { faceDeMateriau } from '../domain/faces.js'
import { useStore } from '../store/useStore.js'
import { pieceAvecApercu } from './apercu.js'
import { textureDeGrain } from './textures.js'
import { creerGeometrie } from './geometrieGrain.js'

const COULEUR_BRUTE = '#d8c7a8' // face sans teinte
const couleurDeTeinte = Object.fromEntries(TEINTES.map((t) => [t.nom, t.couleur]))

export default function PieceMesh({ piece: pieceStockee, selectionnee, chevauche = false }) {
  // Pendant un glissement (déplacement ou redimensionnement), la pièce est dessinée d'après l'aperçu
  const apercu = useStore((s) => (s.apercu && s.apercu.id === pieceStockee.id ? s.apercu : null))
  const piece = pieceAvecApercu(pieceStockee, apercu)
  const position = piece.position
  const { orientation, grains } = piece

  // Boîte dans le repère du modèle (coin minimal + encombrement), puis conversion en repère de la scène
  const [tx, ty, tz] = encombrement(piece)
  const centre = modeleVersScene([position.x + tx / 2, position.y + ty / 2, position.z + tz / 2])

  // Géométrie de la boîte, dont les coordonnées de texture sont réglées face par face : grain à la bonne échelle
  // et dans le sens de la longueur de la pièce
  const geometrie = useMemo(() => creerGeometrie([tx, tz, ty], orientation, grains), [tx, ty, tz, orientation, grains]) // scène : x = X, y = Z, z = Y
  useEffect(() => () => geometrie.dispose(), [geometrie])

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
    <mesh position={centre} geometry={geometrie} onClick={cliquer}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const nomFace = faceDeMateriau(orientation, i)
        const teinte = piece.faces?.[nomFace]
        const base = couleurDeTeinte[teinte]
        const texture = base && grains?.[nomFace] ? textureDeGrain(grains[nomFace]) : null
        return (
          <meshStandardMaterial
            key={`${i}-${texture ? 'grain' : 'uni'}`} // une nouvelle matière quand on passe de uni à grain (Three.js doit recompiler)
            attach={`material-${i}`}
            map={texture}
            color={base ? (texture ? new Color(base).multiplyScalar(GAIN_GRAIN) : base) : COULEUR_BRUTE}
            emissive={selectionnee ? '#5a3a10' : chevauche ? '#4a1010' : '#000000'}
          />
        )
      })}
      {/* contour rouge : chevauchement (F-22) ; orange : pièce sélectionnée */}
      <Edges color={chevauche ? '#e5484d' : selectionnee ? '#ffb347' : '#4a3f33'} />
    </mesh>
  )
}