// Section « Bois à prévoir » de l'onglet Pièces : échelle du dessin, volume réel des pièces, marge pour chutes, volume à acheter.
import { useStore } from '../store/useStore.js'
import { useBois } from '../store/useBois.js'
import { volumeReel, avecMarge, fmtM3 } from '../domain/bois.js'
import { ChampNombre } from './Champs.jsx'

export default function BoisAPrevoir() {
  const pieces = useStore((s) => s.meuble.pieces)
  const notifier = useStore((s) => s.notifier)
  const { marge, echelle, definirMarge, definirEchelle } = useBois()
  const volume = volumeReel(pieces, echelle)

  return (
    <section className="section bois">
      <h3>Bois à prévoir</h3>
      <ChampNombre
        etiquette="Échelle"
        unite="×"
        valeur={echelle}
        onValider={(v) => {
          const resultat = definirEchelle(v)
          if (!resultat.ok) notifier('erreur', "L'échelle doit être un nombre strictement positif (1000 au maximum).")
          return resultat
        }}
      />
      <p className="vide aide">
        1 cm dessiné = {echelle} cm réel{echelle > 1 ? 's' : ''}. Laisse 1 si tu dessines à la taille réelle.
      </p>
      <div className="mesure">
        <span>Volume réel des pièces</span>
        <span>{fmtM3(volume)} m³</span>
      </div>
      <ChampNombre
        etiquette="Marge chutes"
        unite="%"
        valeur={marge}
        onValider={(v) => {
          const resultat = definirMarge(v)
          if (!resultat.ok) notifier('erreur', 'La marge doit être un nombre compris entre 0 et 100 %.')
          return resultat
        }}
      />
      <div className="mesure total">
        <span>Bois à acheter (avec marge)</span>
        <span>{fmtM3(avecMarge(volume, marge))} m³</span>
      </div>
    </section>
  )
}
