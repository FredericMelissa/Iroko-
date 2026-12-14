// Création d'une pièce (F-01, F-20), liste des pièces (F-12) et avertissement de chevauchement (F-22).
import { useState } from 'react'
import { useStore } from '../store/useStore.js'
import { useChevauchements } from '../store/useChevauchements.js'
import { fmt, lireNombre } from './Champs.jsx'

const VIDE = { nom: '', longueur: '', largeur: '', epaisseur: '' }

function NouvellePiece() {
  const creerPiece = useStore((s) => s.creerPiece)
  const [champs, setChamps] = useState(VIDE)
  const maj = (cle) => (e) => setChamps((c) => ({ ...c, [cle]: e.target.value }))

  const soumettre = (e) => {
    e.preventDefault()
    const resultat = creerPiece({
      nom: champs.nom,
      longueur: lireNombre(champs.longueur),
      largeur: lireNombre(champs.largeur),
      epaisseur: lireNombre(champs.epaisseur),
    })
    if (resultat.ok) setChamps(VIDE) // en cas de refus, on garde la saisie pour la corriger
  }

  return (
    <section className="section">
      <h2>Nouvelle pièce</h2>
      <form className="nouvelle" onSubmit={soumettre}>
        <input placeholder="Nom (ex. plateau)" value={champs.nom} onChange={maj('nom')} />
        <div className="rangee">
          <input placeholder="Longueur" value={champs.longueur} onChange={maj('longueur')} />
          <input placeholder="Largeur" value={champs.largeur} onChange={maj('largeur')} />
          <input placeholder="Épaisseur" value={champs.epaisseur} onChange={maj('epaisseur')} />
        </div>
        <button type="submit">Créer la pièce (cm)</button>
        <p className="vide">Si une pièce est sélectionnée, la nouvelle se pose sur son dessus.</p>
      </form>
    </section>
  )
}

export default function PieceList() {
  const pieces = useStore((s) => s.meuble.pieces)
  const selectionId = useStore((s) => s.selectionId)
  const selectionner = useStore((s) => s.selectionner)
  const { couples, ids: enChevauchement } = useChevauchements()
  const nomDe = (id) => pieces.find((p) => p.id === id)?.nom

  return (
    <>
      <NouvellePiece />
      <section className="section">
        <h2>Pièces ({pieces.length})</h2>
        {couples.length > 0 && (
          <div className="alerte" role="alert">
            <strong>Chevauchement</strong>
            {couples.map(({ ids: [a, b] }) => (
              <div key={`${a}-${b}`}>
                {nomDe(a)} et {nomDe(b)} occupent en partie le même volume.
              </div>
            ))}
          </div>
        )}
        {pieces.length === 0 ? (
          <p className="vide">Aucune pièce.</p>
        ) : (
          <ul className="liste-pieces">
            {pieces.map((p) => (
              <li key={p.id}>
                <button
                  className={p.id === selectionId ? 'ligne selectionnee' : 'ligne'}
                  onClick={() => selectionner(p.id)}
                >
                  <span className="nom">
                    {enChevauchement.has(p.id) && <span title="Cette pièce en chevauche une autre">⚠ </span>}
                    {p.nom}
                  </span>
                  <span className="dims">
                    {fmt(p.longueur)} × {fmt(p.largeur)} × {fmt(p.epaisseur)} cm
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}