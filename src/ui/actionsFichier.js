// Actions sur les fichiers, partagées par la barre d'outils et l'écran de démarrage.
// Elles lisent le store au moment de l'appel : elles n'ont besoin d'aucun état React.
import { useStore } from '../store/useStore.js'
import { enregistrer, exporterCSV, choisirEtLire, oublierFichierCourant } from '../io/files.js'
import { commandesCamera } from '../scene/commandesCamera.js'
import { useBois } from '../store/useBois.js'
import { demanderConfirmation } from '../store/useConfirmation.js'
import tableReference from '../data/table.json'

const textes = (erreurs) => erreurs.map((e) => e.message).join(' ')

// F-25 : on prévient avant de remplacer un meuble modifié
const peutRemplacer = () =>
  !useStore.getState().modifie ||
  demanderConfirmation({
    titre: 'Modifications non enregistrées',
    message: 'Le meuble en cours a des modifications qui ne sont pas enregistrées. Si vous continuez, elles seront perdues.',
    confirmer: 'Continuer sans enregistrer',
    annuler: 'Rester ici',
    danger: true,
  })

// Chaque action de remplacement (asynchrone, car elle peut demander une confirmation) renvoie true si le meuble a bien été remplacé, false sinon.
export async function nouveau() {
  if (!(await peutRemplacer())) return false
  useStore.getState().nouveauMeuble()
  oublierFichierCourant() // le nouveau meuble n'a pas encore de fichier
  return true
}

export async function ouvrirReference() {
  if (!(await peutRemplacer())) return false
  useStore.getState().chargerMeuble(tableReference)
  oublierFichierCourant()
  commandesCamera.recentrer()
  return true
}

export async function ouvrir() {
  if (!(await peutRemplacer())) return false
  const resultat = await choisirEtLire()
  if (!resultat) return false // l'utilisateur a annulé
  const etat = useStore.getState()
  if (!resultat.ok) {
    etat.notifier('erreur', textes(resultat.erreurs))
    return false
  }
  etat.chargerMeuble(resultat.meuble)
  oublierFichierCourant() // le prochain enregistrement demandera où écrire
  commandesCamera.recentrer()
  etat.notifier('succes', 'Meuble ouvert.')
  return true
}

async function faireSauvegarde(sous) {
  const etat = useStore.getState()
  const resultat = await enregistrer(etat.meuble, { sous })
  if (resultat.ok) etat.marquerEnregistre()
  else if (!resultat.annule) etat.notifier('erreur', textes(resultat.erreurs))
}

// Enregistrer : réécrit le fichier courant (le premier clic demande où le créer)
export const sauvegarder = () => faireSauvegarde(false)
// Enregistrer sous… : choisit un autre fichier, qui devient le fichier courant
export const sauvegarderSous = () => faireSauvegarde(true)

export function exporter() {
  const etat = useStore.getState()
  const resultat = exporterCSV(etat.meuble, { marge: useBois.getState().marge, echelle: useBois.getState().echelle })
  if (resultat.ok) etat.notifier('succes', 'Liste des pièces exportée.')
  else etat.notifier('erreur', textes(resultat.erreurs))
}