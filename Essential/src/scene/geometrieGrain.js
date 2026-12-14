// Géométrie d'une pièce avec ses coordonnées de texture réglées face par face (étape D) :
// le grain est à la bonne échelle (en centimètres) et suit la longueur de la pièce, même pivotée.
import { BoxGeometry } from 'three'
import { GRAINS } from '../domain/constants.js'
import { faceDeMateriau } from '../domain/faces.js'
import { axeGrain, uvDeFace, transformerUV } from '../domain/grain.js'

const echelleDeGrain = Object.fromEntries(GRAINS.map((g) => [g.nom, g.echelle]))

// tailleScene = [x, y, z] de la boîte dans la scène ; grains = { nomDeFace: nomDeGrain } (peut être absent)
export function creerGeometrie(tailleScene, orientation, grains) {
  const g = new BoxGeometry(...tailleScene)
  const uv = g.attributes.uv
  const axe = axeGrain({ orientation })
  for (let f = 0; f < 6; f++) {
    const echelle = echelleDeGrain[grains?.[faceDeMateriau(orientation, f)]]
    if (!echelle) continue
    const regle = uvDeFace(tailleScene, f, axe, echelle)
    for (let k = 0; k < 4; k++) {
      const [u, v] = transformerUV(uv.getX(4 * f + k), uv.getY(4 * f + k), regle)
      uv.setXY(4 * f + k, u, v)
    }
  }
  return g
}