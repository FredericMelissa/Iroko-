// Actions sur les fichiers, partagées par la barre d'outils et l'écran de démarrage.
// Elles lisent le store au moment de l'appel : elles n'ont besoin d'aucun état React.
import { useStore } from '../store/useStore.js'
import { enregistrer, exporterCSV, choisirEtLire } from '../io/files.js'
import { commandesCamera } from '../scene/commandesCamera.js'
import tableReference from '../data/table.json'

const MESSAGE_PERTE = 'Des modifications ne sont pas enregistrées. Continuer et les perdre ?'
const textes = (erreurs) => erreurs.map((e) => e.message).join(' ')

// F-25 : on prévient avant de remplacer un meuble modifié
const peutRemplacer = () => !useStore.getState().modifie || window.confirm(MESSAGE_PERTE)

// Chaque action de remplacement renvoie true si le meuble a bien été remplacé, false sinon.
export function nouveau() {
  if (!peutRemplacer()) return false
  useStore.getState().nouveauMeuble()
  return true
}

export function ouvrirReference() {
  if (!peutRemplacer()) return false
  useStore.getState().chargerMeuble(tableReference)
  commandesCamera.recentrer()
  return true
}

export async function ouvrir() {
  if (!peutRemplacer()) return false
  const resultat = await choisirEtLire()
  if (!resultat) return false // l'utilisateur a annulé
  const etat = useStore.getState()
  if (!resultat.ok) {
    etat.notifier('erreur', textes(resultat.erreurs))
    return false
  }
  etat.chargerMeuble(resultat.meuble)
  commandesCamera.recentrer()
  etat.notifier('succes', 'Meuble ouvert.')
  return true
}

export function sauvegarder() {
  const etat = useStore.getState()
  const resultat = enregistrer(etat.meuble)
  if (resultat.ok) etat.marquerEnregistre()
  else etat.notifier('erreur', textes(resultat.erreurs))
}

export function exporter() {
  const etat = useStore.getState()
  const resultat = exporterCSV(etat.meuble)
  if (resultat.ok) etat.notifier('succes', 'Liste des pièces exportée.')
  else etat.notifier('erreur', textes(resultat.erreurs))
}