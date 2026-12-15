// Fichiers : enregistrement et réouverture (JSON), export CSV de la liste des pièces.
// Aucun serveur : le navigateur télécharge le fichier, et l'utilisateur en choisit un pour le rouvrir.
import { VERSION_FORMAT } from '../domain/constants.js';
import { validerMeuble, validerFichier } from '../domain/validation.js';
import { MARGE_DEFAUT, ECHELLE_DEFAUT, volumeReel, avecMarge, enM3, arrondir } from '../domain/bois.js';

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
// echelle : 1 cm dessiné = echelle cm réels ; les dimensions et volumes de la liste sont alors des dimensions RÉELLES.
export function listeDecoupe(meuble, echelle = ECHELLE_DEFAUT) {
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
  return [...groupes.values()].map(({ noms, ...g }) => ({
    nom: noms.join(', '),
    longueur: arrondir(g.longueur * echelle, 2),
    largeur: arrondir(g.largeur * echelle, 2),
    epaisseur: arrondir(g.epaisseur * echelle, 2),
    quantite: g.quantite,
    volume: g.quantite * g.longueur * g.largeur * g.epaisseur * echelle ** 3, // cm³ réels pour toute la ligne
  }))
}

// CSV pour Excel en français : séparateur ";", virgule décimale, BOM pour les accents
const cellule = (v) => {
  const s = typeof v === 'number' ? String(v).replace('.', ',') : String(v);
  return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

// Fiche de débit lisible dans Excel : un titre, la liste des pièces à découper, puis le bois à prévoir.
// Les titres et les phrases tiennent dans une seule cellule (ils débordent à droite), et les totaux sont alignés sous la colonne « Volume ».
export function genererCSV(meuble, { marge = MARGE_DEFAUT, echelle = ECHELLE_DEFAUT } = {}) {
  const liste = listeDecoupe(meuble, echelle);
  const total = volumeReel(meuble.pieces, echelle);
  const m3 = (cm3) => arrondir(enM3(cm3), 4);
  const texteEchelle =
    echelle === 1
      ? 'Échelle : 1 (le meuble est dessiné à sa taille réelle, dimensions inchangées)'
      : `Échelle : 1 cm dessiné = ${echelle} cm réels (les dimensions ci-dessous sont les dimensions réelles, celles du dessin multipliées par ${echelle})`;
  const lignes = [
    [`FICHE DE DÉBIT : ${meuble.nom}`],
    [texteEchelle],
    [],
    ['LISTE DES PIÈCES À DÉCOUPER'],
    ['Pièce', 'Longueur (cm)', 'Largeur (cm)', 'Épaisseur (cm)', 'Quantité', 'Volume de la ligne (m³)'],
    ...liste.map((g) => [g.nom, g.longueur, g.largeur, g.epaisseur, g.quantite, m3(g.volume)]),
    [],
    ['BOIS À PRÉVOIR', '', '', '', '', 'Valeur'],
    ['Nombre de pièces à découper', '', '', '', '', meuble.pieces.length],
    ['Volume de bois pour toutes les pièces, sans chutes (m³)', '', '', '', '', m3(total)],
    ['Marge ajoutée pour les chutes (%)', '', '', '', '', marge],
    ['VOLUME DE BOIS À ACHETER, marge comprise (m³)', '', '', '', '', m3(avecMarge(total, marge))],
    [],
    ["Remarque : c'est une estimation. Elle ne tient pas compte de la façon de découper dans les planches ni de leur longueur standard."],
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

// Fichier courant : à la première sauvegarde, le navigateur nous remet une « poignée » vers le fichier choisi.
// Tant qu'on la garde, enregistrer réécrit ce même fichier au lieu d'en télécharger un nouveau à chaque clic.
let fichierCourant = null;

export const oublierFichierCourant = () => {
  fichierCourant = null; // à appeler quand on passe à un autre meuble (nouveau, ouvert, table de référence)
};

// Chrome et Edge savent écrire dans un fichier choisi ; Firefox et Safari non (repli : téléchargement)
const peutChoisirFichier = () => typeof window !== 'undefined' && 'showSaveFilePicker' in window;

async function ecrire(poignee, contenu) {
  const flux = await poignee.createWritable();
  await flux.write(contenu);
  await flux.close();
}

// RM5 : un meuble enregistré contient au moins une pièce
// sous = true : « Enregistrer sous… », on choisit un nouveau fichier même s'il y en a déjà un
export async function enregistrer(meuble, { sous = false } = {}) {
  const erreurs = validerMeuble(meuble, { pourEnregistrement: true });
  if (erreurs.length) return { ok: false, erreurs };
  const contenu = serialiser(meuble);
  const nomFichier = `${nomSur(meuble.nom)}.iroko.json`;

  if (!peutChoisirFichier()) {
    telecharger(nomFichier, contenu, 'application/json');
    return { ok: true };
  }
  try {
    if (!fichierCourant || sous) {
      fichierCourant = await window.showSaveFilePicker({
        suggestedName: nomFichier,
        types: [{ description: 'Meuble Iroko', accept: { 'application/json': ['.json'] } }],
      });
    }
    await ecrire(fichierCourant, contenu);
    return { ok: true };
  } catch (e) {
    if (e?.name === 'AbortError') return { ok: false, annule: true }; // fenêtre de choix fermée : rien à signaler
    fichierCourant = null; // fichier déplacé ou droits refusés : on redemandera l'emplacement
    return { ok: false, erreurs: [{ regle: 'FICHIER', message: "Impossible d'écrire dans le fichier. Réessaie pour choisir un emplacement." }] };
  }
}

export function exporterCSV(meuble, options = {}) {
  const erreurs = validerMeuble(meuble, { pourEnregistrement: true });
  if (erreurs.length) return { ok: false, erreurs };
  telecharger(`${nomSur(meuble.nom)}-pieces.csv`, genererCSV(meuble, options), 'text/csv;charset=utf-8');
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