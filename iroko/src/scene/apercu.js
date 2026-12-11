// Pendant un glissement, le store contient un "aperçu" temporaire (position et/ou dimensions) ; la scène l'affiche
// à la place des valeurs enregistrées. Rien n'est écrit dans le meuble avant le relâchement de la souris.
export function pieceAvecApercu(piece, apercu) {
  if (!apercu || apercu.id !== piece.id) return piece
  return { ...piece, ...(apercu.dimensions ?? {}), position: apercu.position ?? piece.position }
}