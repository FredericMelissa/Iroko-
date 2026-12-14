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


// Grains de bois (étape D, F-31). "echelle" = taille réelle (cm) d'une répétition de l'image : le grain garde une taille crédible.
// Les images (src/assets/textures) sont en niveaux de gris, de luminosité moyenne recentrée : la couleur vient de la teinte.
export const GRAINS = [
  { nom: 'Grain fluide', echelle: 80 },
  { nom: 'Grain serré', echelle: 100 },
  { nom: 'Grain à nœuds', echelle: 100 },
  { nom: 'Grain à yeux', echelle: 60 },
  { nom: 'Grain rayé', echelle: 80 },
];
// Multiplie la couleur de la teinte pour compenser la luminosité moyenne des images (0,62 en espace linéaire : 1 / 0,62)
export const GAIN_GRAIN = 1.62;