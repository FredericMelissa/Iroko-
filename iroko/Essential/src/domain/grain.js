// Grain du bois (étape D) : sens du fil et échelle de l'image sur chaque face d'une pièce. Fonctions pures.
// Principe : l'image de grain est faite pour que les veines courent dans le sens horizontal (axe u de la texture).
// On oriente l'image sur chaque face pour que ses veines suivent la LONGUEUR de la pièce, même si la pièce est pivotée.

const SCENE_DE_MODELE = [0, 2, 1] // axe du modèle (X, Y, Z) -> axe de la scène Three.js (x, z, y)

// Pour chaque face d'une BoxGeometry de Three.js (ordre des matériaux : +x, -x, +y, -y, +z, -z), les axes de la scène
// que parcourent ses deux coordonnées de texture : [axe de u, axe de v]
const AXES_UV = [[2, 1], [2, 1], [0, 2], [0, 2], [0, 1], [0, 1]]

// Axe de la scène (0 = x, 1 = y vertical, 2 = z) sur lequel s'étend la longueur de la pièce
export function axeGrain(piece) {
  const o = piece.orientation
  const ligne = [0, 1, 2].find((r) => Math.abs(o[3 * r]) === 1) // colonne 0 de la matrice = direction de la longueur
  return SCENE_DE_MODELE[ligne]
}

// Comment poser l'image sur la face "face" (0 à 5) d'une boîte de taille "tailleScene" [x, y, z], pour que le fil suive
// l'axe "axeDuGrain" : nombre de répétitions de l'image sur chaque côté, et s'il faut échanger u et v.
// Une face perpendiculaire au fil (le bout de la pièce) garde l'orientation d'origine.
export function uvDeFace(tailleScene, face, axeDuGrain, echelle) {
  const [au, av] = AXES_UV[face]
  return { echange: axeDuGrain === av, repeatU: tailleScene[au] / echelle, repeatV: tailleScene[av] / echelle }
}

// Coordonnées de texture (u, v de 0 à 1 sur la face) après la mise à l'échelle et l'éventuel échange
export function transformerUV(u, v, { echange, repeatU, repeatV }) {
  return echange ? [v * repeatV, u * repeatU] : [u * repeatU, v * repeatV]
}