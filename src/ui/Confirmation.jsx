// Fenêtre de confirmation au style de l'application (remplace window.confirm).
// Accessible : rôle « alertdialog », Échap annule, Tab reste dans la boîte, le focus revient où il était à la fermeture.
import { useEffect, useRef } from 'react'
import { useConfirmation } from '../store/useConfirmation.js'
import { Icone } from './Icones.jsx'

export default function Confirmation() {
  const demande = useConfirmation((s) => s.demande)
  const repondre = useConfirmation((s) => s.repondre)
  const boite = useRef(null)
  const boutonAnnuler = useRef(null)

  useEffect(() => {
    if (!demande) return
    const avant = document.activeElement
    boutonAnnuler.current?.focus() // le choix le moins risqué est présélectionné
    const touche = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        repondre(false)
      } else if (e.key === 'Tab') {
        const boutons = boite.current?.querySelectorAll('button')
        if (!boutons?.length) return
        const premier = boutons[0]
        const dernier = boutons[boutons.length - 1]
        if (e.shiftKey && document.activeElement === premier) {
          e.preventDefault()
          dernier.focus()
        } else if (!e.shiftKey && document.activeElement === dernier) {
          e.preventDefault()
          premier.focus()
        }
      }
    }
    window.addEventListener('keydown', touche)
    return () => {
      window.removeEventListener('keydown', touche)
      if (avant instanceof HTMLElement) avant.focus()
    }
  }, [demande, repondre])

  if (!demande) return null
  return (
    <div className="confirmation-voile" onMouseDown={(e) => e.target === e.currentTarget && repondre(false)}>
      <div
        ref={boite}
        className={`confirmation ${demande.danger ? 'danger' : ''}`}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirmation-titre"
        aria-describedby="confirmation-message"
      >
        <div className="confirmation-entete">
          <span className="confirmation-icone" aria-hidden="true">
            <Icone nom={demande.danger ? 'corbeille' : 'dossier'} taille={20} />
          </span>
          <h2 id="confirmation-titre">{demande.titre}</h2>
        </div>
        <p id="confirmation-message">{demande.message}</p>
        <div className="confirmation-actions">
          <button ref={boutonAnnuler} onClick={() => repondre(false)}>
            {demande.annuler}
          </button>
          <button className={demande.danger ? 'bouton-danger' : 'bouton-principal'} onClick={() => repondre(true)}>
            {demande.confirmer}
          </button>
        </div>
      </div>
    </div>
  )
}
