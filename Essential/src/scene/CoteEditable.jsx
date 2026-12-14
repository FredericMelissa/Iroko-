// Une cote affichée sur la pièce : un clic la transforme en champ de saisie.
// Entrée valide, Échap ou un clic ailleurs annule. Si la valeur est refusée (règle métier), le champ reste ouvert.
import { useState } from 'react'
import { fmt, lireNombre } from '../ui/Champs.jsx'

// La cote est dessinée par-dessus la vue 3D : on empêche ses clics d'atteindre la scène (sinon : désélection)
const isoler = (e) => e.stopPropagation()

export default function CoteEditable({ couleur, valeur, onValider }) {
  const [enEdition, setEnEdition] = useState(false)

  if (!enEdition) {
    return (
      <button
        className="cote"
        style={{ color: couleur, borderColor: couleur }}
        title="Cliquer pour modifier cette dimension"
        onPointerDown={isoler}
        onClick={(e) => {
          e.stopPropagation()
          setEnEdition(true)
        }}
      >
        {fmt(valeur)} cm
      </button>
    )
  }

  return (
    <input
      className="cote-saisie"
      style={{ borderColor: couleur }}
      autoFocus
      defaultValue={fmt(valeur)}
      aria-label="Nouvelle dimension en centimètres"
      onFocus={(e) => e.target.select()}
      onPointerDown={isoler}
      onClick={isoler}
      onBlur={() => setEnEdition(false)}
      onKeyDown={(e) => {
        e.stopPropagation()
        if (e.key === 'Escape') setEnEdition(false)
        if (e.key === 'Enter') {
          const resultat = onValider(lireNombre(e.target.value))
          if (resultat?.ok) setEnEdition(false)
        }
      }}
    />
  )
}