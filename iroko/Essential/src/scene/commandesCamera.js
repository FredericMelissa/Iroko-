// Pont entre la barre d'outils (hors de la scène) et la caméra (dans la scène).
// CameraRig remplace ces deux fonctions dès que la caméra existe ; la barre d'outils les appelle.
export const commandesCamera = {
  vue: () => {},
  recentrer: () => {},
}

// Vues standard (F-09)
export const VUES = [
  ['face', 'Face'],
  ['dessus', 'Dessus'],
  ['dessous', 'Dessous'],
  ['gauche', 'Gauche'],
  ['droite', 'Droite'],
]