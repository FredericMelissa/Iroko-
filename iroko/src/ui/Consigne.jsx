// Consigne affichée sur la vue 3D : dit quoi faire à l'étape en cours des outils « Relier par points » et « Rectangle ».
import { useStore } from '../store/useStore.js'

export default function Consigne() {
  const outil = useStore((s) => s.outil)
  const selection = useStore((s) => s.meuble.pieces.find((p) => p.id === s.selectionId))
  const grab = useStore((s) => s.grab)
  const dessin = useStore((s) => s.dessin)

  let texte = null
  if (outil === 'points') {
    if (!selection) texte = "Relier par points : sélectionne d'abord une pièce dans la liste."
    else if (!grab) texte = `Clique sur un point de « ${selection.nom} » (extrémité ou milieu d'arête) pour la saisir.`
    else texte = `Clique sur un point d'une autre pièce pour y relier « ${selection.nom} ». Échap annule.`
  } else if (outil === 'rectangle') {
    if (!dessin) texte = "Rectangle : clique pour poser le premier coin, sur le sol ou sur une face. Les extrémités et les milieux d'arêtes attirent le curseur."
    else if (!dessin.coin2) texte = 'Clique le coin opposé, ou tape les dimensions (par exemple 120x80) puis Entrée. Échap annule.'
    else texte = "Tire pour donner l'épaisseur puis clique, ou tape-la (par exemple 4) puis Entrée. Échap annule."
  }
  if (!texte) return null
  return <div className="consigne" role="status">{texte}</div>
}