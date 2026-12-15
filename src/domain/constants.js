// Constantes du domaine Iroko (repère du modèle : X rouge, Y vert, Z bleu vertical, en cm)

// Faces, teintes et grains sont GENERES par Acceleo depuis iroko.ecore (voir constantes.generated.js).
export { FACES, TEINTES, GRAINS } from './constantes.generated.js';

export const VERSION_FORMAT = 1;

// Orientation = matrice 3 x 3 stockée ligne par ligne (9 entiers)
export const IDENTITE = [1, 0, 0, 0, 1, 0, 0, 0, 1];

// Quart de tour (+90°) autour d'un axe du monde
export const QUART_DE_TOUR = {
  X: [1, 0, 0, 0, 0, -1, 0, 1, 0],
  Y: [0, 0, 1, 0, 1, 0, -1, 0, 0],
  Z: [0, -1, 0, 1, 0, 0, 0, 0, 1],
};

export const PAS_DEFAUT = 1; // cm, déplacement par poignées (F-05)
export const SEUIL_AIMANTATION = 2; // cm (F-19)
export const TOLERANCE_CHEVAUCHEMENT = 0.01; // cm (F-22)


// Grains de bois (F-31) : les images (src/assets/textures) sont en niveaux de gris, de luminosité moyenne recentrée : la couleur vient de la teinte.
// "echelle" de chaque grain (taille réelle en cm d'une répétition de l'image) : voir GRAINS, généré.
// Multiplie la couleur de la teinte pour compenser la luminosité moyenne des images (0,62 en espace linéaire : 1 / 0,62)
export const GAIN_GRAIN = 1.62;