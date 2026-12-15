// Deux bandeaux : la barre haute (marque, projet, fichiers, annuler/rétablir) et la barre d'outils (outils de la scène, vues).
import { useStore } from '../store/useStore.js'
import { commandesCamera, VUES } from '../scene/commandesCamera.js'
import { nouveau, ouvrir, ouvrirReference, sauvegarder, sauvegarderSous, exporter } from './actionsFichier.js'
import BoutonTheme from './BoutonTheme.jsx'
import { Icone, Logo } from './Icones.jsx'

const OUTILS = [
  ['deplacer', 'Déplacer', 'curseur'],
  ['dimensionner', 'Dimensionner', 'dimensionner'],
  ['points', 'Relier par points', 'points'],
  ['rectangle', 'Rectangle', 'rectangle'],
]

export default function Toolbar() {
  const nom = useStore((s) => s.meuble.nom)
  const modifie = useStore((s) => s.modifie)
  const rienAAnnuler = useStore((s) => s.passe.length === 0)
  const rienARetablir = useStore((s) => s.futur.length === 0)
  const annuler = useStore((s) => s.annuler)
  const retablir = useStore((s) => s.retablir)
  const renommerMeuble = useStore((s) => s.renommerMeuble)
  const outil = useStore((s) => s.outil)
  const definirOutil = useStore((s) => s.definirOutil)

  return (
    <>
      <header className="barre-haut">
        <div className="marque">
          <Logo taille={26} />
          <span className="marque-nom">IROKO</span>
          <span className="marque-sous">Studio</span>
        </div>

        <label className="projet">
          <span>Projet :</span>
          <input
            key={nom}
            defaultValue={nom}
            aria-label="Nom du meuble"
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
            onBlur={(e) => {
              if (e.target.value === nom) return
              if (!renommerMeuble(e.target.value).ok) e.target.value = nom
            }}
          />
        </label>
        {modifie && <span className="point-modifie" title="Modifications non enregistrées">●</span>}

        <nav className="liens">
          <button onClick={nouveau}>Nouveau</button>
          <button onClick={ouvrir}>Ouvrir</button>
          <button onClick={sauvegarder}>Enregistrer</button>
          <button onClick={sauvegarderSous}>Enregistrer sous…</button>
          <button onClick={ouvrirReference}>Table de référence</button>
          <button onClick={exporter}>Exporter (CSV)</button>
        </nav>

        <div className="liens historique">
          <button disabled={rienAAnnuler} onClick={annuler}>
            <Icone nom="annuler" taille={15} /> Annuler
          </button>
          <button disabled={rienARetablir} onClick={retablir}>
            <Icone nom="retablir" taille={15} /> Rétablir
          </button>
          <BoutonTheme />
        </div>
      </header>

      <div className="barre-outils">
        {OUTILS.map(([cle, libelle, icone]) => (
          <button key={cle} className={outil === cle ? 'actif' : ''} onClick={() => definirOutil(cle)}>
            <Icone nom={icone} /> {libelle}
          </button>
        ))}
        <span className="separateur" />
        <div className="vues">
          {VUES.map(([cle, libelle]) => (
            <button key={cle} onClick={() => commandesCamera.vue(cle)}>
              {libelle}
            </button>
          ))}
          <button onClick={() => commandesCamera.recentrer()}>Recentrer</button>
        </div>
      </div>
    </>
  )
}
