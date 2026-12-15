// Barre d'état : nom du meuble, pièce sélectionnée, et encombrement de l'ensemble du meuble.
import { useStore } from '../store/useStore.js'
import { encombrement } from '../domain/geometry.js'
import { fmt } from './Champs.jsx'
import { volumeReel, fmtM3 } from '../domain/bois.js'
import { useBois } from '../store/useBois.js'
import { Icone } from './Icones.jsx'

// Boîte englobante de toutes les pièces : (max - min) sur chaque axe
function tailleMeuble(pieces) {
  if (pieces.length === 0) return null
  const min = [Infinity, Infinity, Infinity]
  const max = [-Infinity, -Infinity, -Infinity]
  for (const p of pieces) {
    const e = encombrement(p)
    ;['x', 'y', 'z'].forEach((axe, i) => {
      min[i] = Math.min(min[i], p.position[axe])
      max[i] = Math.max(max[i], p.position[axe] + e[i])
    })
  }
  return max.map((v, i) => v - min[i])
}

export default function StatusBar() {
  const meuble = useStore((s) => s.meuble)
  const selection = useStore((s) => s.meuble.pieces.find((p) => p.id === s.selectionId))
  const taille = tailleMeuble(meuble.pieces)
  const n = meuble.pieces.length
  const echelle = useBois((s) => s.echelle)

  return (
    <footer className="barre-etat">
      <span className="etat-nom">{meuble.nom}</span>
      <span className="etat-point">•</span>
      <span>{selection ? `1 pièce sélectionnée : ${selection.nom}` : 'Aucune pièce sélectionnée'}</span>
      <span
        className="etat-droite"
        title={taille ? `Encombrement réel du meuble : ${taille.map((v) => fmt(v * echelle)).join(' × ')} cm` : undefined}
      >
        <Icone nom="cube" taille={15} />
        <span>
          {n} pièce{n > 1 ? 's' : ''} · {fmtM3(volumeReel(meuble.pieces, echelle))} m³ de bois{echelle !== 1 ? ` (échelle ×${echelle})` : ''}
        </span>
      </span>
    </footer>
  )
}
