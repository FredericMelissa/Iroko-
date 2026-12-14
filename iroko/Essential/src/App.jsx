// Disposition de l'écran : barre d'outils en haut, vue 3D au centre, panneau latéral à droite (section 3.2 du cahier).
import { useEffect, useState } from 'react'
import { useStore } from './store/useStore.js'
import SceneView from './scene/SceneView.jsx'
import Toolbar from './ui/Toolbar.jsx'
import PieceList from './ui/PieceList.jsx'
import PiecePanel from './ui/PiecePanel.jsx'
import Messages from './ui/Messages.jsx'
import StartScreen from './ui/StartScreen.jsx'
import Consigne from './ui/Consigne.jsx'

// F-25 : le navigateur demande confirmation avant de fermer ou recharger la page si le meuble est modifié
function useAvertissementSortie() {
  const modifie = useStore((s) => s.modifie)
  useEffect(() => {
    if (!modifie) return
    const avertir = (e) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', avertir)
    return () => window.removeEventListener('beforeunload', avertir)
  }, [modifie])
}

export default function App() {
  useAvertissementSortie()
  const [demarre, setDemarre] = useState(false) // F-15 : l'écran de démarrage s'affiche tant qu'aucun choix n'a abouti
  return (
    <div className="application">
      <Toolbar />
      <main className="zone-3d">
        <SceneView />
        <Consigne />
      </main>
      <aside className="panneau">
        <PieceList />
        <PiecePanel />
      </aside>
      <Messages />
      {!demarre && <StartScreen onFermer={() => setDemarre(true)} />}
    </div>
  )
}