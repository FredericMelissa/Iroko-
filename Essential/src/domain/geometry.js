// Géométrie des boîtes alignées sur les axes : orientation, pivot, chevauchement, conversion de repère.
import { QUART_DE_TOUR, TOLERANCE_CHEVAUCHEMENT } from './constants.js';

const arrondir = (v) => Math.round(v * 1e6) / 1e6; // évite 1e-15 après les calculs

// Produit de deux matrices 3 x 3 (lignes mises bout à bout)
export function multiplier(a, b) {
  const r = [];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      r.push(a[3 * i] * b[j] + a[3 * i + 1] * b[3 + j] + a[3 * i + 2] * b[6 + j]);
    }
  }
  return r;
}

export function determinant(o) {
  const [a, b, c, d, e, f, g, h, i] = o;
  return a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
}

// RM6 : l'une des 24 rotations par quarts de tour (même règle que la contrainte OCL orientationValide)
export function orientationValide(o) {
  if (!Array.isArray(o) || o.length !== 9) return false;
  if (!o.every((v) => v === -1 || v === 0 || v === 1)) return false;
  for (let k = 0; k < 3; k++) {
    const ligne = [0, 1, 2].filter((c) => o[3 * k + c] !== 0).length;
    const colonne = [0, 1, 2].filter((r) => o[3 * r + k] !== 0).length;
    if (ligne !== 1 || colonne !== 1) return false;
  }
  return determinant(o) === 1;
}

// Taille de la boîte selon X, Y, Z après rotation (longueur, largeur, épaisseur sont les dimensions de la pièce)
export function encombrement(piece) {
  const d = [piece.longueur, piece.largeur, piece.epaisseur];
  const o = piece.orientation;
  return [0, 1, 2].map((i) =>
    arrondir(Math.abs(o[3 * i]) * d[0] + Math.abs(o[3 * i + 1]) * d[1] + Math.abs(o[3 * i + 2]) * d[2])
  );
}

// Boîte alignée sur les axes : min = position (coin minimal), max = min + encombrement
export function boite(piece) {
  const t = encombrement(piece);
  const p = piece.position;
  const min = [p.x, p.y, p.z];
  return { min, max: min.map((v, i) => arrondir(v + t[i])) };
}

// Pivot de 90° autour d'un axe du monde ('X', 'Y' ou 'Z'), centre de la pièce fixe (F-06, RM6).
// Renvoie la nouvelle orientation et la nouvelle position (coin minimal recalculé).
export function pivoter(piece, axe) {
  const avant = encombrement(piece);
  const centre = [piece.position.x + avant[0] / 2, piece.position.y + avant[1] / 2, piece.position.z + avant[2] / 2];
  const orientation = multiplier(QUART_DE_TOUR[axe], piece.orientation);
  const apres = encombrement({ ...piece, orientation });
  return {
    orientation,
    position: {
      x: arrondir(centre[0] - apres[0] / 2),
      y: arrondir(centre[1] - apres[1] / 2),
      z: arrondir(centre[2] - apres[2] / 2),
    },
  };
}

// RM8 : intersection strictement supérieure à la tolérance sur les trois axes ; un simple contact ne compte pas
export function chevauche(a, b) {
  const A = boite(a);
  const B = boite(b);
  return [0, 1, 2].every(
    (i) => Math.min(A.max[i], B.max[i]) - Math.max(A.min[i], B.min[i]) > TOLERANCE_CHEVAUCHEMENT
  );
}

// Liste des couples d'identifiants [id1, id2] qui se chevauchent
export function couplesChevauchants(pieces) {
  const couples = [];
  for (let i = 0; i < pieces.length; i++) {
    for (let j = i + 1; j < pieces.length; j++) {
      if (chevauche(pieces[i], pieces[j])) couples.push([pieces[i].id, pieces[j].id]);
    }
  }
  return couples;
}

// Conversion modèle (Z vertical) <-> scène Three.js (Y vertical). Seul endroit où elle est faite.
export const modeleVersScene = ([x, y, z]) => [x, z, -y];
export const sceneVersModele = ([x, y, z]) => [x, -z, y];