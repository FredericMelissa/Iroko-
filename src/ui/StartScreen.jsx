// Écran de démarrage (F-15) : trois choix. "onFermer" le fait disparaître quand un choix a abouti.
import { useEffect, useRef } from 'react'
import { nouveau, ouvrir, ouvrirReference } from './actionsFichier.js'
import { Icone } from './Icones.jsx'
import BoutonTheme from './BoutonTheme.jsx'
import Logo3D from './Logo3D.jsx'

// Parallaxe : la position de la souris (de -1 à 1) décale le fond, incline légèrement la scène et déplace
// les éléments à des profondeurs différentes. Le mouvement est lissé et s'arrête dès que la scène est au repos.
// Rien ne bouge si la personne a demandé de réduire les animations.
function useParallaxe(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cible = { x: 0, y: 0 }
    const actuel = { x: 0, y: 0 }
    let image = 0
    const pas = () => {
      actuel.x += (cible.x - actuel.x) * 0.08
      actuel.y += (cible.y - actuel.y) * 0.08
      el.style.setProperty('--px', actuel.x.toFixed(4))
      el.style.setProperty('--py', actuel.y.toFixed(4))
      const repos = Math.abs(cible.x - actuel.x) < 0.001 && Math.abs(cible.y - actuel.y) < 0.001
      image = repos ? 0 : requestAnimationFrame(pas)
    }
    const bouger = (e) => {
      cible.x = (e.clientX / window.innerWidth) * 2 - 1
      cible.y = (e.clientY / window.innerHeight) * 2 - 1
      if (!image) image = requestAnimationFrame(pas)
    }
    window.addEventListener('pointermove', bouger)
    return () => {
      window.removeEventListener('pointermove', bouger)
      cancelAnimationFrame(image)
    }
  }, [ref])
}

export default function StartScreen({ onFermer }) {
  const racine = useRef(null)
  useParallaxe(racine)
  return (
    <div className="demarrage" ref={racine}>
      <div className="fond-lumiere" aria-hidden="true" />
      <div className="fond-lumiere fond-lumiere-2" aria-hidden="true" />
      <div className="fond-vignette" aria-hidden="true" />
      <BoutonTheme className="accueil-theme" />
      <div className="accueil-scene">
      <div className="accueil">
        <Logo3D />
        <h1>IROKO</h1>
        <p className="accueil-sous">Studio</p>
        <p className="accueil-phrase">Concevez. Visualisez. Créez.</p>
        <div className="accueil-choix">
          <button
            className="choix choix-principal"
            onClick={async () => {
              if (await nouveau()) onFermer()
            }}
          >
            <Icone nom="plus" taille={26} />
            Nouveau meuble
          </button>
          <button
            className="choix"
            onClick={async () => {
              if (await ouvrir()) onFermer()
            }}
          >
            <Icone nom="dossier" taille={26} />
            Ouvrir un fichier
          </button>
          <button
            className="choix"
            onClick={async () => {
              if (await ouvrirReference()) onFermer()
            }}
          >
            <Icone nom="base" taille={26} />
            Ouvrir la table de référence
          </button>
        </div>
      </div>
      </div>
    </div>
  )
}
