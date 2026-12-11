// Barre d'outils : fichiers (F-14, F-18), annuler/rétablir (F-17), vues standard (F-09), recentrer (F-24), export (F-23).
import { useStore } from '../store/useStore.js'
import { commandesCamera, VUES } from '../scene/commandesCamera.js'
import { nouveau, ouvrir, ouvrirReference, sauvegarder, exporter } from './actionsFichier.js'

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
    <header className="barre-haut">
      <div className="marque">Iroko</div>
      <input
        className="champ-nom"
        key={nom}
        defaultValue={nom}
        aria-label="Nom du meuble"
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        onBlur={(e) => {
          if (e.target.value === nom) return
          if (!renommerMeuble(e.target.value).ok) e.target.value = nom
        }}
      />
      {modifie && <span className="point-modifie" title="Modifications non enregistrées">●</span>}
      
      <div className="groupe">
        <button onClick={nouveau}>Nouveau</button>
        <button onClick={ouvrir}>Ouvrir</button>
        <button onClick={sauvegarder}>Enregistrer</button>
        <button onClick={ouvrirReference}>Table de référence</button>
      </div>

      <div className="groupe">
        <button disabled={rienAAnnuler} onClick={annuler}>Annuler</button>
        <button disabled={rienARetablir} onClick={retablir}>Rétablir</button>
      </div>

      <div className="groupe">
        <button className={outil === 'deplacer' ? 'actif' : ''} onClick={() => definirOutil('deplacer')}>Déplacer</button>
        <button className={outil === 'dimensionner' ? 'actif' : ''} onClick={() => definirOutil('dimensionner')}>Dimensionner</button>
        <button className={outil === 'points' ? 'actif' : ''} onClick={() => definirOutil('points')}>Relier par points</button>
        <button className={outil === 'rectangle' ? 'actif' : ''} onClick={() => definirOutil('rectangle')}>Rectangle</button>
      </div>
      
      <div className="groupe">
        {VUES.map(([cle, libelle]) => (
          <button key={cle} onClick={() => commandesCamera.vue(cle)}>{libelle}</button>
        ))}
        <button onClick={() => commandesCamera.recentrer()}>Recentrer</button>
      </div>

      <div className="groupe">
        <button onClick={exporter}>Exporter la liste (CSV)</button>
      </div>
    </header>
  )
}