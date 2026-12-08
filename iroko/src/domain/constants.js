// Constantes du domaine Iroko (repère du modèle : X rouge, Y vert, Z bleu vertical, en cm)

export const VERSION_FORMAT = 1;

export const FACES = ['dessus', 'dessous', 'gauche', 'droite', 'avant', 'arrière'];

// Palette : noms neutres, sans nom d'essence (cahier des charges, modèle de données)
export const TEINTES = [
  { nom: 'Teinte crème', couleur: '#E9D8B4' },
  { nom: 'Teinte sable', couleur: '#D9BE8C' },
  { nom: 'Teinte miel', couleur: '#C99A52' },
  { nom: 'Teinte ambre', couleur: '#B37A34' },
  { nom: 'Teinte cuivre', couleur: '#A15F2E' },
  { nom: 'Teinte noisette', couleur: '#7E4A25' },
  { nom: 'Teinte cacao', couleur: '#5B3519' },
  { nom: 'Teinte moka', couleur: '#3E2410' },
];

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