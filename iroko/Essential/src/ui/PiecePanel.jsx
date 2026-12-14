// Pièce sélectionnée : mesures (F-11), modification (F-02), position (F-05), pivot (F-06),
// déplacement à la souris (pas, aimantation), assemblage (F-21), duplication (F-04), suppression (F-03), teinte (F-13).
import { IDENTITE } from '../domain/constants.js'
import { encombrement } from '../domain/geometry.js'
import { useStore } from '../store/useStore.js'
import { ChampNombre, ChampTexte, fmt } from './Champs.jsx'
import Palette from './Palette.jsx'

export default function PiecePanel() {
  const piece = useStore((s) => s.meuble.pieces.find((p) => p.id === s.selectionId))
  const modifierPiece = useStore((s) => s.modifierPiece)
  const pivoterPiece = useStore((s) => s.pivoterPiece)
  const dupliquerPiece = useStore((s) => s.dupliquerPiece)
  const supprimerPiece = useStore((s) => s.supprimerPiece)
  const pas = useStore((s) => s.pas)
  const definirPas = useStore((s) => s.definirPas)
  const aimantation = useStore((s) => s.aimantation)
  const definirAimantation = useStore((s) => s.definirAimantation)
  const notifier = useStore((s) => s.notifier)
  const mode = useStore((s) => s.mode)
  const definirMode = useStore((s) => s.definirMode)

  if (!piece) {
    return <p className="vide">Clique sur une pièce (dans la vue ou dans la liste) pour voir ses mesures.</p>
  }

  const [ex, ey, ez] = encombrement(piece)
  const dOrigine = piece.orientation.every((v, i) => v === IDENTITE[i])
  const dimension = (cle, etiquette) => (
    <ChampNombre etiquette={etiquette} valeur={piece[cle]} onValider={(v) => modifierPiece(piece.id, { [cle]: v })} />
  )
  const coordonnee = (axe, etiquette) => (
    <ChampNombre
      etiquette={etiquette}
      valeur={piece.position[axe]}
      onValider={(v) => modifierPiece(piece.id, { position: { ...piece.position, [axe]: v } })}
    />
  )

  const supprimer = () => {
    if (window.confirm(`Supprimer la pièce « ${piece.nom} » ?`)) supprimerPiece(piece.id)
  }

  return (
    <>
      <section className="section">
        <h2>Pièce sélectionnée</h2>
        <ChampTexte etiquette="Nom" valeur={piece.nom} onValider={(v) => modifierPiece(piece.id, { nom: v })} />
        {dimension('longueur', 'Longueur')}
        {dimension('largeur', 'Largeur')}
        {dimension('epaisseur', 'Épaisseur')}
      </section>

      <section className="section">
        <h3>Mesures</h3>
        <div className="mesure">
          <span>Encombrement (X × Y × Z)</span>
          <span>
            {fmt(ex)} × {fmt(ey)} × {fmt(ez)} cm
          </span>
        </div>
        <div className="mesure">
          <span>Orientation</span>
          <span>{dOrigine ? "d'origine" : 'pivotée'}</span>
        </div>
      </section>

      <section className="section">
        <h3>Position (coin minimal)</h3>
        {coordonnee('x', 'X')}
        {coordonnee('y', 'Y')}
        {coordonnee('z', 'Z (hauteur)')}
      </section>

      <section className="section">
        <h3>Déplacement à la souris</h3>
        <ChampNombre
          etiquette="Pas"
          valeur={pas}
          onValider={(v) => {
            const ok = v > 0
            if (ok) definirPas(v)
            else notifier('erreur', 'Le pas doit être un nombre strictement positif.')
            return { ok }
          }}
        />
        <label className="case">
          <input type="checkbox" checked={aimantation} onChange={(e) => definirAimantation(e.target.checked)} />
          Aimantation aux pièces voisines (2 cm)
        </label>
      </section>

      <section className="section">
        <h3>Pivoter de 90°</h3>
        <div className="rangee">
          <button className="axe-x" onClick={() => pivoterPiece(piece.id, 'X')}>autour de X</button>
          <button className="axe-y" onClick={() => pivoterPiece(piece.id, 'Y')}>autour de Y</button>
          <button className="axe-z" onClick={() => pivoterPiece(piece.id, 'Z')}>autour de Z</button>
        </div>
      </section>

      <section className="section">
        <h3>Assembler</h3>
        <button className={mode === 'coller' ? 'actif' : ''} onClick={() => definirMode('coller')}>
          {mode === 'coller' ? 'Annuler « Coller contre »' : 'Coller contre…'}
        </button>
        {mode === 'coller' && (
          <p className="indice">
            Clique sur une face d'une autre pièce dans la vue : « {piece.nom} » vient s'y coller.
          </p>
        )}
      </section>

      <Palette pieceId={piece.id} />

      <div className="rangee">
        <button onClick={() => dupliquerPiece(piece.id)}>Dupliquer</button>
        <button className="danger" onClick={supprimer}>Supprimer</button>
      </div>
    </>
  )
}