// État central d'Iroko : le meuble et ses pièces sont la seule source de vérité.
// Chaque action est une transition de l'état ; l'historique garde une copie du meuble avant chaque action.
import { create } from 'zustand';
import { IDENTITE, PAS_DEFAUT, FACES } from '../domain/constants.js';
import { boite, encombrement, pivoter } from '../domain/geometry.js';
import { validerPiece, validerMeuble, nomUnique } from '../domain/validation.js';
import { faceDeMateriau, directionDeMateriau } from '../domain/faces.js';
import { positionCollee } from '../domain/snap.js';
import { redimensionner } from '../domain/dimensions.js';
import { positionApresLiaison } from '../domain/points.js';
import { pieceDepuisRectangle, nomParDefaut } from '../domain/dessin.js';

const LIMITE_HISTORIQUE = 100;
const nouvelId = () => 'p' + Math.random().toString(36).slice(2, 10);
const meubleVide = (nom = 'Nouveau meuble') => ({ nom, pieces: [] });

export const useStore = create((set, get) => {
  const notifier = (type, texte) => set({ message: { id: Math.random(), type, texte } });

  // Refus d'une saisie contraire aux règles métier : message explicite, état inchangé (F-16, F-26)
  const refuser = (erreurs) => {
    notifier('erreur', erreurs.map((e) => e.message).join(' '));
    return { ok: false, erreurs };
  };

  // Applique une transition : sauvegarde l'ancien meuble pour annuler, vide les actions à rétablir
  const appliquer = (meuble, extra = {}) =>
    set((s) => ({
      passe: [...s.passe, s.meuble].slice(-LIMITE_HISTORIQUE),
      futur: [],
      meuble,
      modifie: true,
      ...extra,
    }));

  const trouver = (id) => get().meuble.pieces.find((p) => p.id === id);

  const remplacer = (id, piece) => ({
    ...get().meuble,
    pieces: get().meuble.pieces.map((p) => (p.id === id ? piece : p)),
  });

  // Modifie une pièce existante après validation
  const changer = (id, changements) => {
    const ancienne = trouver(id);
    if (!ancienne) return { ok: false, erreurs: [] };
    const nouvelle = { ...ancienne, ...changements };
    const erreurs = validerPiece(nouvelle, get().meuble.pieces);
    if (erreurs.length) return refuser(erreurs);
    appliquer(remplacer(id, nouvelle));
    return { ok: true };
  };

  return {
    meuble: meubleVide(),
    selectionId: null,
    pas: PAS_DEFAUT,
        teinteActive: null, // teinte choisie dans la palette (nom), utilisée pour peindre
        grainActif: 'Grain fluide', // grain appliqué avec la teinte (null = teinte unie)
        aimantation: true, // F-19
    apercu: null, // { id, position } pendant un glissement : affichage temporaire, hors historique
    mode: null, // ce que fait le prochain clic sur une face : 'coller' (F-21), 'peindre' (F-13b) ou null
    outil: 'deplacer', // outil actif : 'deplacer' (flèches), 'dimensionner' (faces) ou 'points' (relier par points)
    grab: null, // outil « points » : point saisi sur la pièce sélectionnée, { type, position, pieceId }
    dessin: null, // outil « rectangle » : { plan, coin1 } puis { plan, coin1, coin2 } pendant le tracé
    passe: [],
    futur: [],
    modifie: false, // vrai s'il y a des modifications non enregistrées (F-25)
    message: null, // { id, type: 'succes' | 'erreur' | 'info', texte } affiché par l'interface (F-26)

    notifier,
    selectionner: (id) => set((s) => ({ selectionId: id, mode: s.mode === 'coller' ? null : s.mode })),
    choisirTeinte: (nom) => set({ teinteActive: nom }),
    choisirGrain: (nom) => set({ grainActif: nom }),
    definirAimantation: (actif) => set({ aimantation: Boolean(actif) }),
    definirApercu: (apercu) => set({ apercu }),
    definirOutil: (outil) => set({ outil, grab: null, dessin: null, apercu: null }), // changer d'outil annule toute saisie en cours
    definirMode: (mode) => set((s) => ({ mode: s.mode === mode ? null : mode })), // un second appel désactive le mode
    definirPas: (pas) => {
      if (typeof pas === 'number' && pas > 0) set({ pas });
    },

    // F-01, F-20 : sans sélection la pièce apparaît à l'origine ; avec une sélection, sur son dessus
    creerPiece: ({ nom, longueur, largeur, epaisseur }) => {
      const { meuble, selectionId } = get();
      const sel = trouver(selectionId);
      let position = { x: 0, y: 0, z: 0 };
      if (sel) {
        const b = boite(sel);
        position = { x: b.min[0], y: b.min[1], z: b.max[2] };
      }
      const brut = typeof nom === 'string' ? nom.trim() : '';
      const piece = {
        id: nouvelId(),
        nom: brut ? nomUnique(brut, meuble.pieces) : '', // RM4 : nom unique généré à la création
        forme: 'bloc',
        longueur, largeur, epaisseur,
        position,
        orientation: [...IDENTITE],
        faces: {},
      };
      const erreurs = validerPiece(piece, meuble.pieces);
      if (erreurs.length) return refuser(erreurs);
      appliquer({ ...meuble, pieces: [...meuble.pieces, piece] }, { selectionId: piece.id });
      return { ok: true, id: piece.id };
    },

    // F-02, F-05 : nom, dimensions, position (le déplacement par poignées appelle ceci au relâchement)
    modifierPiece: (id, changements) => changer(id, changements),

    // F-03 (la confirmation est demandée par l'interface avant d'appeler cette action)
    supprimerPiece: (id) => {
      const { meuble, selectionId } = get();
      if (!trouver(id)) return { ok: false, erreurs: [] };
      appliquer(
        { ...meuble, pieces: meuble.pieces.filter((p) => p.id !== id) },
        { selectionId: selectionId === id ? null : selectionId }
      );
      return { ok: true };
    },

    // F-04 : la copie reçoit un nom unique et se place à côté de l'originale, contre elle (contact, pas chevauchement)
    dupliquerPiece: (id) => {
      const { meuble } = get();
      const p = trouver(id);
      if (!p) return { ok: false, erreurs: [] };
      const copie = {
        ...p,
        id: nouvelId(),
        nom: nomUnique(p.nom, meuble.pieces),
        position: { ...p.position, x: p.position.x + encombrement(p)[0] },
        orientation: [...p.orientation],
        faces: { ...p.faces },
      };
      appliquer({ ...meuble, pieces: [...meuble.pieces, copie] }, { selectionId: copie.id });
      return { ok: true, id: copie.id };
    },

    // F-06 : pivot de 90° autour de l'axe 'X', 'Y' ou 'Z' du monde
    pivoterPiece: (id, axe) => {
      const p = trouver(id);
      if (!p || !['X', 'Y', 'Z'].includes(axe)) return { ok: false, erreurs: [] };
      return changer(id, pivoter(p, axe));
    },

        // F-13a : la même teinte (et le grain choisi) sur les six faces ; teinte = null retire la peinture
    peindrePiece: (id, teinte) => {
      const { grainActif } = get();
      const faces = {};
      const grains = {};
      if (teinte) {
        FACES.forEach((f) => {
          faces[f] = teinte;
          if (grainActif) grains[f] = grainActif;
        });
      }
      return changer(id, { faces, grains });
    },

    // F-13b : une seule face
    peindreFace: (id, face, teinte) => {
      const p = trouver(id);
      if (!p) return { ok: false, erreurs: [] };
      const { grainActif } = get();
      const faces = { ...p.faces };
      const grains = { ...(p.grains || {}) };
      if (teinte) {
        faces[face] = teinte;
        if (grainActif) grains[face] = grainActif;
        else delete grains[face];
      } else {
        delete faces[face];
        delete grains[face];
      }
      return changer(id, { faces, grains });
    },

        // F-13b : clic sur une face en mode peinture. Le nom de la face suit la pièce, même pivotée (RM7).
    peindreFaceCliquee: (id, materiau) => {
      const p = trouver(id)
      if (!p) return { ok: false, erreurs: [] }
      const { teinteActive } = get()
      if (!teinteActive) return refuser([{ regle: 'TEINTE', message: "Choisis d'abord une teinte dans la palette." }])
      return get().peindreFace(id, faceDeMateriau(p.orientation, materiau), teinteActive)
    },

    // F-21 : clic sur une face d'une autre pièce en mode "coller contre"
    collerContreFace: (id, idCible, materiau) => {
      const p = trouver(id)
      const cible = trouver(idCible)
      if (!p || !cible || id === idCible) return { ok: false, erreurs: [] }
      const resultat = changer(id, { position: positionCollee(p, cible, directionDeMateriau(materiau)) })
      if (resultat.ok) {
        set({ mode: null })
        notifier('succes', `« ${p.nom} » est collée contre « ${cible.nom} ».`)
      }
      return resultat
    },
        // Cote modifiée dans la vue : donne l'étendue demandée (cm) à la pièce sur l'axe k du monde ; la validation décide
    redimensionnerAxe: (id, k, valeur) => {
      const p = trouver(id);
      if (!p) return { ok: false, erreurs: [] };
      return changer(id, redimensionner(p, k, 'max', valeur));
    },
        // Étape B : saisir un point de la pièce sélectionnée, puis la relier à un point d'une autre pièce
    saisirPoint: (point) => {
      const { selectionId } = get();
      if (!selectionId) {
        notifier('info', "Sélectionne d'abord une pièce.");
        return { ok: false };
      }
      if (point.pieceId !== selectionId) return { ok: false };
      set({ grab: point });
      return { ok: true };
    },
    annulerSaisie: () => set({ grab: null, apercu: null }),
    relierParPoints: (cible) => {
      const { grab, selectionId } = get();
      const p = trouver(selectionId);
      const autre = trouver(cible.pieceId);
      if (!grab || !p || !autre || autre.id === p.id) return { ok: false, erreurs: [] };
      const resultat = changer(selectionId, { position: positionApresLiaison(p, grab.position, cible.position) });
      set({ grab: null, apercu: null });
      if (resultat.ok) notifier('succes', `« ${p.nom} » est reliée à « ${autre.nom} ».`);
      return resultat;
    },
        // Étape C : dessiner un rectangle sur une surface (deux clics), puis le tirer en épaisseur (troisième clic)
    commencerRectangle: (plan, coin1) => {
      set({ dessin: { plan, coin1 } });
      return { ok: true };
    },
    fixerRectangle: (coin2) => {
      const { dessin } = get();
      if (!dessin || dessin.coin2) return { ok: false };
      const trop = Math.abs(coin2[0] - dessin.coin1[0]) < 0.1 || Math.abs(coin2[1] - dessin.coin1[1]) < 0.1;
      if (trop) return refuser([{ regle: 'RM3', message: 'Le rectangle est trop petit : éloigne le deuxième coin du premier.' }]);
      set({ dessin: { ...dessin, coin2 } });
      return { ok: true };
    },
    terminerPiece: (distance) => {
      const { dessin, meuble } = get();
      if (!dessin || !dessin.coin2) return { ok: false };
      const base = pieceDepuisRectangle({ plan: dessin.plan, coin1: dessin.coin1, coin2: dessin.coin2, distance });
      if (!base) return refuser([{ regle: 'RM3', message: "L'épaisseur est trop petite : tire davantage, ou tape une valeur (par exemple 4)." }]);
      const piece = { ...base, id: nouvelId(), nom: nomParDefaut(meuble.pieces) };
      const erreurs = validerPiece(piece, meuble.pieces);
      if (erreurs.length) return refuser(erreurs);
      appliquer({ ...meuble, pieces: [...meuble.pieces, piece] }, { selectionId: piece.id, dessin: null, apercu: null });
      notifier('succes', `Pièce « ${piece.nom} » créée : ${piece.longueur} × ${piece.largeur} × ${piece.epaisseur} cm.`);
      return { ok: true, id: piece.id };
    },
    annulerDessin: () => set({ dessin: null, apercu: null }),
    renommerMeuble: (nom) => {
      const meuble = { ...get().meuble, nom };
      const erreurs = validerMeuble(meuble).filter((e) => e.regle === 'RM1');
      if (erreurs.length) return refuser(erreurs);
      appliquer(meuble);
      return { ok: true };
    },

    // F-17 : annuler / rétablir
    annuler: () => {
      const { passe, meuble, futur, selectionId } = get();
      if (passe.length === 0) return;
      const precedent = passe[passe.length - 1];
      set({
        meuble: precedent,
        passe: passe.slice(0, -1),
        futur: [meuble, ...futur],
        selectionId: precedent.pieces.some((p) => p.id === selectionId) ? selectionId : null,
        modifie: true,
      });
    },
    retablir: () => {
      const { passe, meuble, futur, selectionId } = get();
      if (futur.length === 0) return;
      const suivant = futur[0];
      set({
        meuble: suivant,
        passe: [...passe, meuble],
        futur: futur.slice(1),
        selectionId: suivant.pieces.some((p) => p.id === selectionId) ? selectionId : null,
        modifie: true,
      });
    },

    // Nouveau meuble, ou ouverture d'un meuble déjà validé par files.js : l'historique repart de zéro
    nouveauMeuble: (nom) =>
      set({ meuble: meubleVide(nom), selectionId: null, passe: [], futur: [], modifie: false }),
    chargerMeuble: (data) =>
      set({
        meuble: { nom: data.nom, pieces: data.pieces.map((p) => ({ ...p, faces: p.faces || {} })) },
        selectionId: null, passe: [], futur: [], modifie: false,
      }),
    marquerEnregistre: () => {
      set({ modifie: false });
      notifier('succes', 'Meuble enregistré.');
    },
  };
});