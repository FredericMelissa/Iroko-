// Noms de faces d'une pièce. Le nom est attaché à la pièce, pas à la scène (RM7) :
// quand la pièce pivote, ses faces la suivent.
// Convention à orientation nulle : droite = +X, gauche = -X, arrière = +Y, avant = -Y, dessus = +Z, dessous = -Z.

const NORMALES_LOCALES = {
  droite: [1, 0, 0],
  gauche: [-1, 0, 0],
  arrière: [0, 1, 0],
  avant: [0, -1, 0],
  dessus: [0, 0, 1],
  dessous: [0, 0, -1],
};

// Direction (dans le repère du modèle) vers laquelle regarde chacune des 6 faces d'une BoxGeometry de Three.js,
// dans l'ordre de ses matériaux : +x, -x, +y, -y, +z, -z de la scène (scène y = modèle Z, scène z = modèle -Y).
const DIRECTIONS_MATERIAUX = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 0, 1],
  [0, 0, -1],
  [0, -1, 0],
  [0, 1, 0],
];

// Quelle face de la pièce est le matériau numéro i (0 à 5) ? L'orientation est une matrice de rotation :
// sa transposée donne la direction de la face dans le repère de la pièce.
export function faceDeMateriau(orientation, i) {
  const d = DIRECTIONS_MATERIAUX[i];
  const local = [0, 1, 2].map((k) => orientation[k] * d[0] + orientation[3 + k] * d[1] + orientation[6 + k] * d[2]);
  return Object.keys(NORMALES_LOCALES).find((nom) => NORMALES_LOCALES[nom].every((v, k) => v === local[k]));
}


// Direction (repère du modèle) vers laquelle regarde le matériau i : c'est la normale de la face cliquée.
export const directionDeMateriau = (i) => DIRECTIONS_MATERIAUX[i];