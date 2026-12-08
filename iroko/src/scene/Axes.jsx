// Repère d'axes à l'origine (F-10) : X rouge, Y vert, Z bleu (vertical). La demi-ligne négative est en pointillés.
import { Line } from '@react-three/drei'
import { modeleVersScene } from '../domain/geometry.js'

const LONGUEUR = 150 // cm
// Mêmes couleurs que les variables CSS --axe-x, --axe-y, --axe-z
const AXES = [
  { couleur: '#e03b3b', direction: [1, 0, 0] },
  { couleur: '#3fb34f', direction: [0, 1, 0] },
  { couleur: '#3b6fe0', direction: [0, 0, 1] },
]

export default function Axes() {
  return (
    <group>
      {AXES.map(({ couleur, direction }) => {
        const positif = modeleVersScene(direction.map((v) => v * LONGUEUR))
        const negatif = modeleVersScene(direction.map((v) => -v * LONGUEUR))
        return (
          <group key={couleur}>
            <Line points={[[0, 0, 0], positif]} color={couleur} lineWidth={3} />
            <Line points={[[0, 0, 0], negatif]} color={couleur} lineWidth={1.5} dashed dashSize={6} gapSize={4} />
          </group>
        )
      })}
    </group>
  )
}