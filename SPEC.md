# Spec : Suivi quotidien 2027

## Objectif

Construire une Progressive Web App installable sur Android/Google Pixel pour suivre personnellement plusieurs trackers configurables pendant l'année 2027 et au-delà.

L'application doit permettre à son utilisateur unique de :

- créer, modifier, désactiver et supprimer des trackers ;
- créer plusieurs sous-catégories par tracker ;
- définir pour chaque sous-catégorie une palette de statuts composée d'un libellé et d'une couleur ;
- enregistrer pour chaque jour une gommette par sous-catégorie et un commentaire libre ;
- consulter un calendrier, une synthèse globale et une vue détaillée par tracker ;
- identifier les journées incomplètes ;
- recevoir, si Android/Chrome le permet, une notification quotidienne à une heure choisie ;
- conserver toutes les données localement et réaliser des sauvegardes via export/import JSON.

La réussite est obtenue lorsque l'utilisateur peut installer l'application sur son Pixel, la lancer hors ligne, saisir une journée complète, retrouver cette saisie dans les vues de consultation, exporter ses données puis les restaurer.

## Hypothèses explicites

1. L'application est une PWA installable, pas une application Android native.
2. Les données restent locales sur l'appareil, sans compte ni serveur.
3. Une seule personne utilise l'application sur un navigateur Android.
4. Les notifications système ne peuvent pas être garanties à 100 % sur toutes les versions de Chrome/Android ; un rappel dans l'application reste obligatoire.
5. Les trois trackers « Course », « Matin » et « Muscu » sont proposés au premier lancement comme exemples éditables.
6. Les statuts sont configurables par sous-catégorie.
7. Les commentaires sont optionnels.
8. Aucun rappel ne propose ou n'exige une tâche à accomplir.

Toute modification de ces hypothèses doit être approuvée avant l'implémentation concernée.

## Périmètre fonctionnel

### Trackers

- Au premier lancement, créer les trackers exemples suivants :
  - Course ;
  - Matin ;
  - Muscu.
- Chaque tracker possède un nom, une couleur d'identification, un ordre d'affichage et un état actif/désactivé.
- Une sous-catégorie possède un nom, un ordre d'affichage et une palette de statuts.
- Une palette contient au moins un statut.
- Chaque statut possède un libellé non vide, une couleur et un ordre d'affichage.
- L'utilisateur peut modifier les noms, couleurs, ordres, statuts et sous-catégories.
- La suppression d'un tracker ou d'une sous-catégorie demande une confirmation et indique les données historiques concernées.

### Saisie quotidienne

- Chaque journée est identifiée par une date locale au format `AAAA-MM-DD`.
- Pour chaque sous-catégorie active du tracker, l'utilisateur peut choisir zéro ou une gommette.
- Une sous-catégorie sans gommette est considérée comme non renseignée.
- Chaque jour peut posséder un commentaire libre limité à 4 000 caractères.
- Modifier une saisie ne crée pas de doublon pour la même date et la même sous-catégorie.
- Les saisies peuvent être affichées pour les jours passés, présents et futurs, sans blocage technique.

### Jour incomplet

- Un jour est incomplet lorsqu'au moins une sous-catégorie active attend une gommette.
- Le tableau de bord affiche les jours incomplets dans une zone clairement séparée.
- Aucun libellé ni aucune notification ne doit culpabiliser l'utilisateur.
- Les rappels portent uniquement sur « des éléments restent à compléter ».

### Consultation

- Le calendrier affiche chaque jour avec un état visible : complet, incomplet ou sans saisie.
- Une vue globale présente le nombre de jours complets, incomplets et sans saisie sur une période choisie.
- Une vue par tracker présente sa progression par période et l'historique de ses sous-catégories.
- Chaque statut reste identifiable sans dépendre uniquement de la couleur : libellé visible ou texte accessible.
- Les vues sont utilisables à 320 px de largeur et sur mobile Pixel.

### Rappels

- Une heure quotidienne est configurable.
- L'application demande l'autorisation de notification lorsque l'utilisateur l'active.
- Si l'autorisation est accordée et que Chrome/Android autorise l'exécution en arrière-plan, une notification peut être envoyée pour les jours incomplets.
- Si l'autorisation est refusée ou indisponible, l'application affiche toujours un rappel dans l'application.
- Aucun rappel ne contient d'ordre, de reproche ou d'expression culpabilisante.
- Le rappel ne doit pas être envoyé si tous les éléments du jour sont renseignés.

### Stockage et sauvegarde

- Les données sont enregistrées localement dans IndexedDB.
- Les données ne sont jamais envoyées à un serveur.
- Un export produit un fichier JSON versionné contenant configuration, saisies et métadonnées.
- Un import valide la structure et la version avant de modifier les données.
- Un import doit proposer une confirmation avant écriture.
- L'utilisateur peut réinitialiser l'application après confirmation explicite.

## Stack technique proposée

- React 18+
- TypeScript 5+
- Vite 5+
- `vite-plugin-pwa`
- IndexedDB via Dexie 4+
- Vitest pour les tests unitaires
- Testing Library pour les tests d'interface
- Playwright pour les tests navigateur essentiels
- CSS natif ou un système de tokens CSS maintenable, sans framework UI imposé

Les versions exactes seront figées dans `package-lock.json` lors de l'initialisation.

## Commandes

Après installation :

```powershell
npm ci
npm run dev -- --host 0.0.0.0
npm run build
npm run preview -- --host 0.0.0.0
npm run typecheck
npm run lint
npm test -- --run
npm run test:e2e
```

## Structure du projet

```text
src/
  app/                 # Composition de l'application et navigation
  components/          # Composants d'interface réutilisables
  features/
    configuration/    # Trackers, sous-catégories et palettes
    saisie/           # Saisie quotidienne
    consultation/     # Calendrier et synthèses
    rappels/          # Préférences et détection des incomplets
  data/
    database.ts        # Schéma IndexedDB
    repositories.ts    # Accès aux données
  domain/
    types.ts           # Types métier
    validation.ts      # Validation des données
  i18n/                # Textes français
  styles/              # Tokens, thème et styles globaux
tests/
  unit/
  integration/
e2e/
public/
  icons/
docs/
  installation-pixel.md
  notifications-pwa.md
```

## Style de code

- TypeScript strict.
- Fonctions et composants nommés en anglais technique, commentaires et textes utilisateur en français.
- Pas de logique métier dans les composants d'affichage.
- Préférer les petits composants orientés responsabilité.
- Utiliser des identifiants UUID pour les éléments persistés.
- Utiliser des dates locales et ne pas convertir une date calendaire en UTC.

Exemple attendu :

```typescript
export type EtatJour = "complet" | "incomplet" | "sans-saisie";

export function calculerEtatJour(
  sousCategoriesActives: readonly string[],
  gommettesDuJour: ReadonlyMap<string, string>,
): EtatJour {
  if (gommettesDuJour.size === 0) {
    return "sans-saisie";
  }

  const toutesRenseignees = sousCategoriesActives.every((id) =>
    gommettesDuJour.has(id),
  );

  return toutesRenseignees ? "complet" : "incomplet";
}
```

## Stratégie de test

- Tests unitaires pour les calculs d'état, les validations et les exports/imports.
- Tests d'intégration pour les opérations IndexedDB avec base temporaire.
- Tests de composants pour la saisie, les formulaires de configuration et les états vides.
- Tests e2e pour :
  - premier lancement avec trackers exemples ;
  - saisie d'une journée ;
  - affichage dans calendrier et synthèse ;
  - export puis import ;
  - fonctionnement hors ligne après installation ;
  - largeur d'écran 320 px.
- Les tests doivent valider les cas limites : palette vide, doublon de saisie, import invalide, commentaires trop longs et jour incomplet.

## Limites et règles de sécurité

- Toujours : garder les données locales, valider les imports, demander confirmation avant suppression/réinitialisation, afficher les statuts par couleur et texte.
- À demander avant : ajout d'une dépendance, changement du schéma IndexedDB, ajout d'un service externe ou changement du périmètre PWA.
- Jamais : envoyer les données à un serveur, stocker un secret dans le dépôt, supprimer un test en échec sans approbation, rendre une couleur obligatoire comme seule information.

## Critères de succès

1. Un utilisateur peut créer un tracker et une sous-catégorie avec une palette personnalisée.
2. Une saisie complète peut être créée, modifiée et retrouvée après rechargement.
3. Le calendrier distingue correctement les jours complets, incomplets et sans saisie.
4. La synthèse globale et la vue par tracker présentent les mêmes données que la saisie.
5. Un jour incomplet apparaît dans l'application sans formulation culpabilisante.
6. Un rappel configuré peut être affiché dans l'application ; les limites des notifications système sont documentées.
7. Un export peut être réimporté sans perte de données dans une application réinitialisée.
8. L'application fonctionne hors ligne après son premier chargement.
9. Les écrans essentiels passent les tests d'accessibilité automatisés et manuels.
10. Le dépôt contient une documentation d'installation Android/PWA en français.

## Questions ouvertes

1. Faut-il permettre plusieurs palettes prédéfinies lors de la création d'un statut, ou tout choisir manuellement dès la première version ?
2. Le calendrier doit-il afficher les 12 mois de 2027 seulement ou toute période libre ?
3. La notification PWA doit-elle être testée sur Chrome Android installé sur le Pixel avant d'être considérée comme une fonctionnalité stable ?
4. Quel niveau de détail souhaite-tu dans la synthèse par tracker : taux, comptages bruts, séries mensuelles ou les trois ?
5. Souhaites-tu que la suppression d'un tracker conserve ses données historiques mais les masque, ou les supprime définitivement après confirmation ?

Les questions ouvertes n'empêchent pas de commencer les modules `stockage-export` et `configuration`, mais les décisions qui influencent ces modules devront être prises avant leur implémentation.
