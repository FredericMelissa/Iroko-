// Écran de démarrage (F-15) : trois choix. "onFermer" le fait disparaître quand un choix a abouti.
import { nouveau, ouvrir, ouvrirReference } from './actionsFichier.js'

export default function StartScreen({ onFermer }) {
  return (
    <div className="demarrage">
      <div className="carte">
        <h1>Iroko</h1>
        <p>Modélise un meuble en 3D, pièce par pièce.</p>
        <button
          onClick={() => {
            if (nouveau()) onFermer()
          }}
        >
          Nouveau meuble
        </button>
        <button
          onClick={async () => {
            if (await ouvrir()) onFermer()
          }}
        >
          Ouvrir un fichier
        </button>
        <button
          onClick={() => {
            if (ouvrirReference()) onFermer()
          }}
        >
          Ouvrir la table de référence
        </button>
      </div>
    </div>
  )
}