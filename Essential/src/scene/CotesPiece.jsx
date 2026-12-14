// Les trois cotes de la pièce sélectionnée, dessinées sur ses arêtes (étape A). Rien n'est affiché pour les autres pièces.
// Chaque cote donne l'étendue de la pièce sur un axe du monde et se modifie par un clic.
import { Html, Line } from '@react-three/drei'
import { useStore } from '../store/useStore.js'
import { boite, encombrement, modeleVersScene } from '../domain/geometry.js'
import { pieceAvecApercu } from './apercu.js'
import CoteEditable from './CoteEditable.jsx'

const DECALAGE = 10 // cm : l'étiquette est écartée de l'arête pour ne pas masquer la pièce

export default function CotesPiece() {
  const pieceStockee = useStore((s) => s.meuble.pieces.find((p) => p.id === s.selectionId))
  const apercu = useStore((s) => s.apercu)
  if (!pieceStockee) return null

  const piece = pieceAvecApercu(pieceStockee, apercu)
  const { min, max } = boite(piece)
  const taille = encombrement(piece)
  const milieu = (a, b) => (a + b) / 2
  const O = DECALAGE

  // Une cote par axe : l'arête qu'elle mesure (début → fin), la position de l'étiquette et la couleur de l'axe
  const cotes = [
    { k: 0, couleur: '#e03b3b', debut: [min[0], min[1], min[2]], fin: [max[0], min[1], min[2]], etiquette: [milieu(min[0], max[0]), min[1] - O, min[2]] },
    { k: 1, couleur: '#3fb34f', debut: [max[0], min[1], min[2]], fin: [max[0], max[1], min[2]], etiquette: [max[0] + O, milieu(min[1], max[1]), min[2]] },
    { k: 2, couleur: '#3b6fe0', debut: [min[0], min[1], min[2]], fin: [min[0], min[1], max[2]], etiquette: [min[0] - O, min[1] - O, milieu(min[2], max[2])] },
  ]

  return (
    <group>
      {cotes.map(({ k, couleur, debut, fin, etiquette }) => (
        <group key={k}>
          <Line points={[modeleVersScene(debut), modeleVersScene(fin)]} color={couleur} lineWidth={2} depthTest={false} />
          <Html position={modeleVersScene(etiquette)} center zIndexRange={[5, 0]}>
            <CoteEditable
              couleur={couleur}
              valeur={taille[k]}
              onValider={(v) => useStore.getState().redimensionnerAxe(pieceStockee.id, k, v)}
            />
          </Html>
        </group>
      ))}
    </group>
  )
}