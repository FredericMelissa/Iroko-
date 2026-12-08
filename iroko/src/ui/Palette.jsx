// Palette de teintes : on choisit une teinte, puis on l'applique à la pièce sélectionnée entière (F-13a)
// ou à une seule face cliquée dans la vue (F-13b).
import { TEINTES } from '../domain/constants.js'
import { useStore } from '../store/useStore.js'

export default function Palette({ pieceId }) {
  const teinteActive = useStore((s) => s.teinteActive)
  const choisirTeinte = useStore((s) => s.choisirTeinte)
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
      <div className="rangee">
        <button disabled={!teinteActive} onClick={() => peindrePiece(pieceId, teinteActive)}>
          Appliquer à la pièce
        </button>
        <button onClick={() => peindrePiece(pieceId, null)}>Retirer la teinte</button>
        <button className={mode === 'peindre' ? 'actif' : ''} onClick={() => definirMode('peindre')}>
          {mode === 'peindre' ? 'Terminer la peinture par face' : 'Peindre une face'}
        </button>
      </div>
      {mode === 'peindre' && (
        <p className="indice">Clique sur une face d'une pièce dans la vue : seule cette face prend la teinte.</p>
      )}
    </section>
  )
}