// Bouton qui bascule entre le mode sombre et le mode clair.
import { useTheme } from './theme.js'
import { Icone } from './Icones.jsx'

export default function BoutonTheme({ className = '' }) {
  const theme = useTheme((s) => s.theme)
  const basculer = useTheme((s) => s.basculer)
  const versClair = theme === 'sombre'
  const libelle = versClair ? 'Mode clair' : 'Mode sombre'
  return (
    <button className={className} onClick={basculer} title={`Passer en ${libelle.toLowerCase()}`}>
      <Icone nom={versClair ? 'soleil' : 'lune'} taille={15} /> {libelle}
    </button>
  )
}
