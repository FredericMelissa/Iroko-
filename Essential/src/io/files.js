// Fichiers : enregistrement et réouverture (JSON), export CSV de la liste des pièces.
// Aucun serveur : le navigateur télécharge le fichier, et l'utilisateur en choisit un pour le rouvrir.
import { VERSION_FORMAT } from '../domain/constants.js';
import { validerMeuble, validerFichier } from '../domain/validation.js';

// ---------- Format JSON (F-14) ----------

export function serialiser(meuble) {
  return JSON.stringify({ version: VERSION_FORMAT, nom: meuble.nom, pieces: meuble.pieces }, null, 2);
}

// Lit un fichier choisi par l'utilisateur et le contrôle avant tout chargement
export async function lireFichier(fichier) {
  let data;
  try {
    data = JSON.parse(await fichier.text());
  } catch {
    return { ok: false, erreurs: [{ regle: 'FICHIER', message: "Ce fichier n'est pas un fichier JSON valide." }] };
  }
  const erreurs = validerFichier(data);
  return erreurs.length ? { ok: false, erreurs } : { ok: true, meuble: data };
}

// ---------- Liste de découpe et CSV (F-23) ----------

const baseNom = (nom) => nom.trim().replace(/\s*\d+$/, '') || nom.trim(); // "pied 3" -> "pied"

// Regroupe les pièces identiques (même nom de base et mêmes dimensions). La colonne "nom" garde les vrais noms :
// "plateau" ; "pied 1, pied 2, pied 3, pied 4" (quantité 4) ; ou "pied 1" et "pied 2" sur deux lignes si leurs dimensions diffèrent.
export function listeDecoupe(meuble) {
  const groupes = new Map()
  for (const p of meuble.pieces) {
    const cle = `${baseNom(p.nom)}|${p.longueur}|${p.largeur}|${p.epaisseur}`
    const g = groupes.get(cle)
    if (g) {
      g.quantite += 1
      g.noms.push(p.nom.trim())
    } else {
      groupes.set(cle, { noms: [p.nom.trim()], longueur: p.longueur, largeur: p.largeur, epaisseur: p.epaisseur, quantite: 1 })
    }
  }
  return [...groupes.values()].map(({ noms, ...reste }) => ({ ...reste, nom: noms.join(', ') }))
}

// CSV pour Excel en français : séparateur ";", virgule décimale, BOM pour les accents
const cellule = (v) => {
  const s = typeof v === 'number' ? String(v).replace('.', ',') : String(v);
  return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function genererCSV(meuble) {
  const lignes = [
    ['nom', 'longueur (cm)', 'largeur (cm)', 'épaisseur (cm)', 'quantité'],
    ...listeDecoupe(meuble).map((g) => [g.nom, g.longueur, g.largeur, g.epaisseur, g.quantite]),
  ];
  return '\uFEFF' + lignes.map((l) => l.map(cellule).join(';')).join('\r\n');
}

// ---------- Fonctions qui touchent au navigateur (non testables hors navigateur) ----------

const nomSur = (nom) => nom.replace(/[\\/:*?"<>|]/g, '_');

function telecharger(nomFichier, contenu, type) {
  const url = URL.createObjectURL(new Blob([contenu], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nomFichier;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// RM5 : un meuble enregistré contient au moins une pièce
export function enregistrer(meuble) {
  const erreurs = validerMeuble(meuble, { pourEnregistrement: true });
  if (erreurs.length) return { ok: false, erreurs };
  telecharger(`${nomSur(meuble.nom)}.iroko.json`, serialiser(meuble), 'application/json');
  return { ok: true };
}

export function exporterCSV(meuble) {
  const erreurs = validerMeuble(meuble, { pourEnregistrement: true });
  if (erreurs.length) return { ok: false, erreurs };
  telecharger(`${nomSur(meuble.nom)}-pieces.csv`, genererCSV(meuble), 'text/csv;charset=utf-8');
  return { ok: true };
}

// Ouvre la fenêtre de choix de fichier ; renvoie null si l'utilisateur annule
export function choisirEtLire() {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.addEventListener('change', async () => {
      const f = input.files[0];
      resolve(f ? await lireFichier(f) : null);
    });
    input.addEventListener('cancel', () => resolve(null));
    input.click();
  });
}