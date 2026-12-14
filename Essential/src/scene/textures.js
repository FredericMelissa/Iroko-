// Les images de grain (étape D). Une image est chargée une seule fois, à la première utilisation, puis partagée.
// Les noms sont ceux de GRAINS (domain/constants.js) ; les fichiers sont dans src/assets/textures.
import { TextureLoader, RepeatWrapping, SRGBColorSpace } from 'three'
import fluide from '../assets/textures/grain-fluide.jpg'
import serre from '../assets/textures/grain-serre.jpg'
import noeuds from '../assets/textures/grain-noeuds.jpg'
import yeux from '../assets/textures/grain-yeux.jpg'
import raye from '../assets/textures/grain-raye.jpg'

export const URL_GRAIN = {
  'Grain fluide': fluide,
  'Grain serré': serre,
  'Grain à nœuds': noeuds,
  'Grain à yeux': yeux,
  'Grain rayé': raye,
}

const cache = new Map()
let chargeur = null

export function textureDeGrain(nom) {
  if (!URL_GRAIN[nom]) return null
  if (!cache.has(nom)) {
    chargeur = chargeur ?? new TextureLoader()
    const texture = chargeur.load(URL_GRAIN[nom])
    texture.wrapS = RepeatWrapping // l'image se répète : les pièces plus grandes qu'une répétition restent couvertes
    texture.wrapT = RepeatWrapping
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = 8 // grain net quand on regarde une face de biais
    cache.set(nom, texture)
  }
  return cache.get(nom)
}