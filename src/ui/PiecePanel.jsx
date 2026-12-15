// Onglet Dimensions : nom et dimensions (F-02), position (F-05), rotation de 90° (F-06), mesures (F-11),
// déplacement à la souris (pas, aimantation), assemblage « Coller contre » (F-21).
import { useState } from 'react'
import { IDENTITE } from '../domain/constants.js'
import { encombrement } from '../domain/geometry.js'
import { useStore } from '../store/useStore.js'
import { ChampNombre, ChampTexte, fmt } from './Champs.jsx'
import { Icone } from './Icones.jsx'

const Pastille = ({ axe }) => <i className={`pastille pastille-${axe}`} />

export default function PanneauDimensions() {
  const piece = useStore((s) => s.meuble.pieces.find((p) => p.id === s.selectionId))
  const modifierPiece = useStore((s) => s.modifierPiece)
  const pivoterPiece = useStore((s) => s.pivoterPiece)
  const pas = useStore((s) => s.pas)
  const definirPas = useStore((s) => s.definirPas)
  const aimantation = useStore((s) => s.aimantation)
  const definirAimantation = useStore((s) => s.definirAimantation)
  const notifier = useStore((s) => s.notifier)
  const mode = useStore((s) => s.mode)
  const definirMode = useStore((s) => s.definirMode)
  const [axe, setAxe] = useState('Z') // axe choisi pour « Pivoter de 90° »

  if (!piece) {
    return <p className="vide">Clique sur une pièce (dans la vue ou dans la liste) pour voir ses mesures.</p>
  }

  const [ex, ey, ez] = encombrement(piece)
  const dOrigine = piece.orientation.every((v, i) => v === IDENTITE[i])
  const dimension = (cle, etiquette) => (
    <ChampNombre etiquette={etiquette} valeur={piece[cle]} onValider={(v) => modifierPiece(piece.id, { [cle]: v })} />
  )
  const coordonnee = (a, etiquette) => (
    <ChampNombre
      etiquette={
        <>
          <Pastille axe={a} />
          {etiquette}
        </>
      }
      valeur={piece.position[a]}
      onValider={(v) => modifierPiece(piece.id, { position: { ...piece.position, [a]: v } })}
    />
  )

  return (
    <>
      <section className="section">
        <h3>Dimensions physiques</h3>
        <ChampTexte etiquette="Nom" valeur={piece.nom} onValider={(v) => modifierPiece(piece.id, { nom: v })} />
        {dimension('longueur', 'Longueur')}
        {dimension('largeur', 'Largeur')}
        {dimension('epaisseur', 'Épaisseur')}
      </section>

      <section className="section">
        <h3>Position</h3>
        {coordonnee('x', 'X')}
        {coordonnee('y', 'Y')}
        {coordonnee('z', 'Z (hauteur)')}
        <p className="vide">Coin minimal de la pièce, en centimètres.</p>
      </section>

      <section className="section">
        <h3>Rotation</h3>
        {['X', 'Y', 'Z'].map((a) => (
          <label key={a} className="choix-axe">
            <span>
              <Pastille axe={a.toLowerCase()} />
              {a}
            </span>
            <input type="radio" name="axe-rotation" checked={axe === a} onChange={() => setAxe(a)} />
          </label>
        ))}
        <button className="primaire plein" onClick={() => pivoterPiece(piece.id, axe)}>
          <Icone nom="pivot" /> Pivoter de 90°
        </button>
      </section>

      

      <details className="repli">
        <summary>
          Mesures <Icone nom="chevron" taille={16} />
        </summary>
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
      </details>

      <details className="repli">
        <summary>
          Déplacement à la souris <Icone nom="chevron" taille={16} />
        </summary>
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
      </details>
    </>
  )
}
