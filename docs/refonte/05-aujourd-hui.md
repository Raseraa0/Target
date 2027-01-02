# Phase 5 - Slice Aujourd'hui

Date : 2027-01-02

## Fonctionnalités couvertes

- F02 : trackers actifs et sous-catégories.
- F04 : sélection de date.
- F05 : jour précédent/suivant.
- F06 : retour à aujourd'hui.
- F07 : sélection/désélection des statuts.
- F08 : état complet/incomplet/sans saisie.
- F09 : indicateur de tracker incomplet.
- F10 : libellés des statuts.
- F11 : commentaire quotidien.
- F12 : persistance du commentaire au blur.

## Modifications

- Direction provisoire retirée ; la direction retenue est appliquée.
- Statuts visibles avec couleur, libellé, coche et état sélectionné.
- Chargement initial explicite.
- Erreur de chargement explicite avec action Réessayer.
- État vide avec action vers la configuration.
- Cibles tactiles secondaires portées à 48 px dans la tranche mobile.
- Initialisation des exemples rendue idempotente pour éviter la duplication lors du StrictMode.

## Vérification automatique

- TypeScript : réussi.
- ESLint : réussi.
- Vitest : 18 tests réussis.
- Playwright : 10 tests réussis.
- Build PWA : réussi.
- Largeur 320 px : aucun débordement horizontal.
- Cibles tactiles : aucun bouton sous 48 px dans le test ciblé.

## Test manuel à faire

1. Ouvrir l'application sur le Pixel.
2. Vérifier que la date du jour est visible.
3. Choisir une gommette pour chaque sous-catégorie.
4. Vérifier que la couleur, le libellé et la coche indiquent la sélection.
5. Désélectionner une gommette.
6. Ajouter un commentaire puis quitter/revenir à l'écran.
7. Recharger la PWA et vérifier que la saisie reste.
8. Changer de date avec les flèches puis revenir à Aujourd'hui.
9. Tester à 320 px et avec une police système agrandie.
10. Tester le mode sombre.

## Hors périmètre de cette slice

- Calendrier.
- Synthèse.
- Réglages.
- Configuration des trackers.
