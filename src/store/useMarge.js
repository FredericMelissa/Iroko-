// Marge pour chutes (en %) utilisée par l'écran « Bois à prévoir » et par l'export CSV.
// C'est un réglage de l'interface : il ne fait pas partie du meuble et n'est pas enregistré dans son fichier.
import { create } from 'zustand'
import { MARGE_DEFAUT, margeValide } from '../domain/bois.js'

export const useMarge = create((set) => ({
  marge: MARGE_DEFAUT,
  definirMarge: (marge) => {
    if (!margeValide(marge)) return { ok: false }
    set({ marge })
    return { ok: true }
  },
}))
