// Panneau flottant à trois onglets : Pièces (création, liste), Dimensions (mesures, position, pivot), Matière (teinte, grain).
import { useState } from 'react'
import { useStore } from '../store/useStore.js'
import PieceList from './PieceList.jsx'
import PanneauDimensions from './PiecePanel.jsx'
import Palette from './Palette.jsx'
import { Icone } from './Icones.jsx'

const ONGLETS = [
  ['pieces', 'Pièces', 'cube'],
  ['dimensions', 'Dimensions', 'regle'],
  ['matiere', 'Matière', 'palette'],
]

function Matiere() {
  const piece = useStore((s) => s.meuble.pieces.find((p) => p.id === s.selectionId))
  if (!piece) return <p className="vide">Sélectionne une pièce pour choisir sa teinte et son grain.</p>
  return <Palette pieceId={piece.id} />
}

export default function Panneau() {
  const [onglet, setOnglet] = useState('pieces')
  return (
    <aside className="panneau">
      <div className="onglets" role="tablist">
        {ONGLETS.map(([cle, libelle, icone]) => (
          <button
            key={cle}
            role="tab"
            aria-selected={onglet === cle}
            className={onglet === cle ? 'onglet actif-onglet' : 'onglet'}
            onClick={() => setOnglet(cle)}
          >
            <Icone nom={icone} taille={20} />
            <span>{libelle}</span>
          </button>
        ))}
      </div>
      <div className="contenu-panneau">
        {onglet === 'pieces' && <PieceList />}
        {onglet === 'dimensions' && <PanneauDimensions />}
        {onglet === 'matiere' && <Matiere />}
      </div>
    </aside>
  )
}
