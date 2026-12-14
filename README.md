# Iroko

Application web de modélisation de meubles en 3D pour les menuisiers. Elle se limite aux pièces rectilignes :
on crée des pièces (plateau, pieds…), on les déplace à la souris, on les pivote, on les peint, puis on enregistre
le meuble et on exporte la liste des pièces à découper.

Projet réalisé dans le cadre du cours d'Ingénierie des modèles (EPD-HSE-5081, ENSPD).
Le cahier des charges est dans le dossier du projet ; le guide de prise en main est dans `GUIDE.md`.

## Prérequis

- Node.js (version LTS) et un navigateur de bureau récent (Chrome, Firefox ou Edge).

## Lancer l'application

```
npm install
npm run dev
```

Ouvrir l'adresse affichée (en général http://localhost:5173). Aucun serveur n'est nécessaire :
l'application s'exécute entièrement dans le navigateur, et les meubles restent sur l'ordinateur.

## Lancer les tests

```
npm test
```

Les tests couvrent les règles métier RM1 à RM9, la géométrie, l'aimantation, les fichiers et le scénario de
démonstration du cahier des charges (section VII).

## Organisation du code

| Dossier | Rôle |
|---|---|
| `src/domain` | Règles métier et calculs, sans React ni Three.js : constantes, géométrie (pivot, chevauchement, conversion de repère), validation, faces, déplacement et aimantation |
| `src/store` | État central (Zustand) : le meuble et ses pièces sont la seule source de vérité ; historique annuler/rétablir |
| `src/io` | Enregistrement et réouverture (JSON), liste des pièces (CSV) |
| `src/scene` | Vue 3D (React Three Fiber) : pièces, axes, caméra, poignées de déplacement |
| `src/ui` | Barre d'outils, panneau latéral, écran de démarrage, messages |
| `src/data` | Meuble de référence (la table) |
| `tests` | Tests automatiques |

## Principe

Les données sont séparées de l'affichage : la scène 3D, le panneau, l'enregistrement et l'export lisent tous la
même structure (le meuble). Chaque action passe par la validation des règles métier avant de modifier l'état.
Repère : X rouge, Y vert, Z bleu (vertical), en centimètres ; Three.js utilise Y vertical, et la conversion est
faite à un seul endroit (`src/domain/geometry.js`).