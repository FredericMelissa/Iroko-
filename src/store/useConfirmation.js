// Boîte de confirmation d'Iroko, à la place de window.confirm.
// demander({ titre, message, confirmer, annuler, danger }) renvoie une promesse : true si l'utilisateur confirme,
// false s'il annule (bouton, touche Échap ou clic en dehors de la boîte). Une seule boîte est ouverte à la fois.
import { create } from 'zustand'

let resoudre = null

export const useConfirmation = create((set, get) => ({
  demande: null,
  demander: (options) => {
    if (resoudre) resoudre(false) // une demande encore ouverte est annulée
    return new Promise((resolve) => {
      resoudre = resolve
      set({ demande: { danger: false, confirmer: 'Confirmer', annuler: 'Annuler', ...options } })
    })
  },
  repondre: (reponse) => {
    const fin = resoudre
    resoudre = null
    set({ demande: null })
    if (fin) fin(reponse)
  },
}))

// Raccourci utilisable partout, y compris hors de React (actions de fichiers)
export const demanderConfirmation = (options) => useConfirmation.getState().demander(options)
