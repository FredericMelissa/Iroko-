// Réglages du calcul de bois : échelle du dessin et marge pour chutes.
// Ce sont des réglages de l'interface : ils ne font pas partie du meuble et ne sont pas enregistrés dans son fichier.
import { create } from 'zustand'
import { MARGE_DEFAUT, ECHELLE_DEFAUT, margeValide, echelleValide } from '../domain/bois.js'

export const useBois = create((set) => ({
  marge: MARGE_DEFAUT,
  echelle: ECHELLE_DEFAUT,
  definirMarge: (marge) => {
    if (!margeValide(marge)) return { ok: false }
    set({ marge })
    return { ok: true }
  },
  definirEchelle: (echelle) => {
    if (!echelleValide(echelle)) return { ok: false }
    set({ echelle })
    return { ok: true }
  },
}))
