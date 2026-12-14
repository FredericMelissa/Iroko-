// Règles métier RM1 à RM9. Chaque fonction renvoie une liste d'erreurs { regle, message } (vide = valide).
import { FACES, TEINTES, GRAINS, VERSION_FORMAT } from './constants.js';
import { orientationValide, couplesChevauchants } from './geometry.js';

const nombreFini = (v) => typeof v === 'number' && Number.isFinite(v);
const nomsTeintes = TEINTES.map((t) => t.nom);
const nomsGrains = GRAINS.map((g) => g.nom);

// Valide une pièce ; "autres" = les autres pièces du meuble (pour l'unicité du nom, RM4)
export function validerPiece(piece, autres = []) {
  const e = [];
  const nom = typeof piece.nom === 'string' ? piece.nom.trim() : '';
  if (nom.length === 0) e.push({ regle: 'RM2', message: 'Le nom de la pièce ne peut pas être vide.' });
  if (nom.length > 0 && autres.some((p) => p.id !== piece.id && p.nom.trim() === nom)) {
    e.push({ regle: 'RM4', message: `Le nom « ${nom} » est déjà utilisé par une autre pièce.` });
  }
  for (const dim of ['longueur', 'largeur', 'epaisseur']) {
    if (!nombreFini(piece[dim])) e.push({ regle: 'RM9', message: `La ${dim} doit être un nombre.` });
    else if (piece[dim] <= 0) e.push({ regle: 'RM3', message: `La ${dim} doit être strictement positive.` });
  }
  const p = piece.position;
  if (!p || !nombreFini(p.x) || !nombreFini(p.y) || !nombreFini(p.z)) {
    e.push({ regle: 'RM9', message: 'La position doit être composée de trois nombres.' });
  }
  if (!orientationValide(piece.orientation)) {
    e.push({ regle: 'RM6', message: "L'orientation doit être obtenue par quarts de tour (90°)." });
  }
  for (const [face, teinte] of Object.entries(piece.faces || {})) {
    if (!FACES.includes(face)) e.push({ regle: 'RM7', message: `Face inconnue : ${face}.` });
    else if (!nomsTeintes.includes(teinte)) e.push({ regle: 'RM7', message: `Teinte inconnue : ${teinte}.` });
  }
  for (const [face, grain] of Object.entries(piece.grains || {})) {
    if (!FACES.includes(face)) e.push({ regle: 'RM7', message: `Face inconnue : ${face}.` });
    else if (!nomsGrains.includes(grain)) e.push({ regle: 'RM7', message: `Grain inconnu : ${grain}.` });
  }
  return e;
}

// Valide un meuble. pourEnregistrement = true : RM5 (au moins une pièce) devient obligatoire.
export function validerMeuble(meuble, { pourEnregistrement = false } = {}) {
  const e = [];
  const nom = typeof meuble.nom === 'string' ? meuble.nom.trim() : '';
  if (nom.length === 0) e.push({ regle: 'RM1', message: 'Le nom du meuble ne peut pas être vide.' });
  const pieces = Array.isArray(meuble.pieces) ? meuble.pieces : [];
  if (pourEnregistrement && pieces.length === 0) {
    e.push({ regle: 'RM5', message: 'Un meuble enregistré doit contenir au moins une pièce.' });
  }
  const ids = new Set();
  for (const piece of pieces) {
    if (ids.has(piece.id)) e.push({ regle: 'RM4', message: `Identifiant en double : ${piece.id}.` });
    ids.add(piece.id);
    e.push(...validerPiece(piece, pieces));
  }
  return e;
}

// RM8 : avertissements (ne bloquent jamais la saisie)
export function avertissements(pieces) {
  return couplesChevauchants(pieces).map(([a, b]) => ({
    regle: 'RM8',
    ids: [a, b],
    message: 'Ces deux pièces occupent en partie le même volume.',
  }));
}

// Nom unique pour une création ou une duplication (RM4) : "pied 1" -> "pied 5" si pied 2 à 4 existent
export function nomUnique(souhaite, pieces) {
  const pris = new Set(pieces.map((p) => p.nom.trim()));
  const base = souhaite.trim().replace(/\s*\d+$/, '') || 'pièce';
  if (!pris.has(souhaite.trim())) return souhaite.trim();
  let n = 2;
  while (pris.has(`${base} ${n}`)) n++;
  return `${base} ${n}`;
}

// Contrôle d'un fichier rouvert (format, version, règles métier) avant chargement
export function validerFichier(data) {
  if (!data || typeof data !== 'object') return [{ regle: 'FICHIER', message: 'Fichier illisible.' }];
  if (data.version !== VERSION_FORMAT) {
    return [{ regle: 'FICHIER', message: `Version de format non prise en charge : ${data.version}.` }];
  }
  if (!Array.isArray(data.pieces)) return [{ regle: 'FICHIER', message: 'La liste des pièces est absente.' }];
  return validerMeuble(data, { pourEnregistrement: true });
}