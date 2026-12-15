// Palette de teintes et de grains : on choisit une teinte et un grain, puis on les applique à la pièce sélectionnée entière
// (F-13a) ou à une seule face cliquée dans la vue (F-13b). Le grain remplace la teinte unie par un grain de bois (F-31).
import { TEINTES, GRAINS } from '../domain/constants.js'
import { useStore } from '../store/useStore.js'
import { URL_GRAIN } from '../scene/textures.js'
import { Icone } from './Icones.jsx'

export default function Palette({ pieceId }) {
  const teinteActive = useStore((s) => s.teinteActive)
  const choisirTeinte = useStore((s) => s.choisirTeinte)
  const grainActif = useStore((s) => s.grainActif)
  const choisirGrain = useStore((s) => s.choisirGrain)
  const peindrePiece = useStore((s) => s.peindrePiece)
  const mode = useStore((s) => s.mode)
  const definirMode = useStore((s) => s.definirMode)

  return (
    <section className="section">
      <h3>Teintes</h3>
      <div className="palette">
        {TEINTES.map((t) => (
          <button
            key={t.nom}
            className={t.nom === teinteActive ? 'teinte active' : 'teinte'}
            style={{ background: t.couleur }}
            title={t.nom}
            aria-label={t.nom}
            onClick={() => choisirTeinte(t.nom)}
          />
        ))}
      </div>
      <p className="vide">{teinteActive ?? 'Aucune teinte choisie'}</p>

      <h3>Grain</h3>
      <div className="grains">
        <button
          className={grainActif === null ? 'grain active' : 'grain'}
          onClick={() => choisirGrain(null)}
          title="Teinte unie, sans grain"
          aria-label="Teinte unie"
        >
          Uni
        </button>
        {GRAINS.map((g) => (
          <button
            key={g.nom}
            className={g.nom === grainActif ? 'grain active' : 'grain'}
            style={{ backgroundImage: `url(${URL_GRAIN[g.nom]})` }}
            onClick={() => choisirGrain(g.nom)}
            title={g.nom}
            aria-label={g.nom}
          />
        ))}
      </div>
      <p className="vide">{grainActif ?? 'Teinte unie (sans grain)'}</p>

      <button className="primaire plein" disabled={!teinteActive} onClick={() => peindrePiece(pieceId, teinteActive)}>
        <Icone nom="check" /> Appliquer à la pièce
      </button>
      <div className="rangee sous-actions">
        <button onClick={() => peindrePiece(pieceId, null)}>Retirer la teinte</button>
        <button className={mode === 'peindre' ? 'actif' : ''} onClick={() => definirMode('peindre')}>
          {mode === 'peindre' ? 'Terminer la peinture par face' : 'Peindre une face'}
        </button>
      </div>
      {mode === 'peindre' && (
        <p className="indice">Clique sur une face d'une pièce dans la vue : seule cette face prend la teinte et le grain.</p>
      )}
    </section>
  )
}