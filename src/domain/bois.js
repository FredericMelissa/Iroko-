// Quantité de bois : volume des pièces, échelle et marge pour les chutes. Calculs purs, sans React ni Three.js.
// Les dimensions dessinées sont en cm : un volume est en cm³, et 1 m³ = 1 000 000 cm³.
// Échelle : « 1 cm dessiné = échelle cm réels ». Les longueurs sont multipliées par l'échelle, les volumes par son CUBE
// (un meuble dessiné 10 fois trop petit a un volume réel 1000 fois plus grand).

export const MARGE_DEFAUT = 15 // en %, valeur de départ modifiable par le menuisier
export const ECHELLE_DEFAUT = 1 // 1 = le meuble est dessiné à sa taille réelle

export const volumePiece = (p) => p.longueur * p.largeur * p.epaisseur

export const volumeTotal = (pieces) => pieces.reduce((somme, p) => somme + volumePiece(p), 0)

// Volume réel des pièces (en cm³) une fois l'échelle appliquée
export const volumeReel = (pieces, echelle = ECHELLE_DEFAUT) => volumeTotal(pieces) * echelle ** 3

export const enM3 = (cm3) => cm3 / 1e6

export const avecMarge = (volume, marge) => volume * (1 + marge / 100)

// Une marge est un pourcentage entre 0 et 100
export const margeValide = (marge) => Number.isFinite(marge) && marge >= 0 && marge <= 100

// Une échelle est un nombre strictement positif (au plus 1000, pour repérer une faute de frappe)
export const echelleValide = (echelle) => Number.isFinite(echelle) && echelle > 0 && echelle <= 1000

// Arrondi à n décimales (évite les 0,04540000001 dus aux calculs en virgule flottante)
export const arrondir = (x, n) => Math.round(x * 10 ** n) / 10 ** n

// Affichage d'un volume donné en cm³, exprimé en m³ avec une virgule : 45400 -> "0,0454"
export const fmtM3 = (cm3) => arrondir(enM3(cm3), 4).toFixed(4).replace('.', ',')
