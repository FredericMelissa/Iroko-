// Thème de l'interface : « sombre » (par défaut) ou « clair ». Le choix est mémorisé dans le navigateur.
// Il s'applique par l'attribut data-theme de <html> (les couleurs du CSS en dépendent) et la scène 3D le lit aussi.
import { create } from 'zustand'

const CLE = 'iroko-theme'

function lireChoix() {
  try {
    const v = localStorage.getItem(CLE)
    if (v === 'clair' || v === 'sombre') return v
  } catch {
    // stockage indisponible : on garde le thème par défaut
  }
  return 'sombre'
}

const appliquer = (theme) => {
  document.documentElement.dataset.theme = theme
}

const initial = lireChoix()
appliquer(initial)

export const useTheme = create((set, get) => ({
  theme: initial,
  basculer: () => {
    const theme = get().theme === 'sombre' ? 'clair' : 'sombre'
    appliquer(theme)
    try {
      localStorage.setItem(CLE, theme)
    } catch {
      // le choix ne sera pas mémorisé, mais le thème change quand même
    }
    set({ theme })
  },
}))
