// Écran de démarrage (F-15) : trois choix. "onFermer" le fait disparaître quand un choix a abouti.
import { nouveau, ouvrir, ouvrirReference } from './actionsFichier.js'
import { Icone, Logo } from './Icones.jsx'
import BoutonTheme from './BoutonTheme.jsx'

export default function StartScreen({ onFermer }) {
  return (
    <div className="demarrage">
      <BoutonTheme className="accueil-theme" />
      <div className="accueil">
        <Logo taille={92} />
        <h1>IROKO</h1>
        <p className="accueil-sous">Studio</p>
        <p className="accueil-phrase">Concevez. Visualisez. Créez.</p>
        <div className="accueil-choix">
          <button
            className="choix choix-principal"
            onClick={async () => {
              if (await nouveau()) onFermer()
            }}
          >
            <Icone nom="plus" taille={26} />
            Nouveau meuble
          </button>
          <button
            className="choix"
            onClick={async () => {
              if (await ouvrir()) onFermer()
            }}
          >
            <Icone nom="dossier" taille={26} />
            Ouvrir un fichier
          </button>
          <button
            className="choix"
            onClick={async () => {
              if (await ouvrirReference()) onFermer()
            }}
          >
            <Icone nom="base" taille={26} />
            Ouvrir la table de référence
          </button>
        </div>
      </div>
    </div>
  )
}
