# Phase 5 - Ordre de refonte écran par écran

Date : 2027-01-02

## Principes d'exécution

- Une surface à la fois.
- Aucun changement de logique métier, d'API ou de modèle de données.
- Toutes les fonctionnalités Fxx de l'inventaire restent présentes.
- Chaque slice doit conserver les tests existants, ajouter les tests nécessaires et être vérifiable à 320 px.
- Aucun écran n'est considéré terminé sans ses états chargement, vide, erreur, hors ligne et succès.

## Ordre proposé

### 1. Aujourd'hui

Justification : écran principal et action la plus importante.

Fonctionnalités concernées : F02, F04–F12.

Travail attendu :

- hiérarchie date + état du jour + progression ;
- statuts avec couleur, libellé et état ;
- contrôle quotidien facile au pouce ;
- commentaire dans une zone secondaire ;
- états chargement, vide, erreur, hors ligne et succès ;
- 48 x 48 px pour les contrôles secondaires.

Test manuel : choisir/désélectionner une gommette, changer de date, ajouter un commentaire, recharger et vérifier la persistance.

### 2. Calendrier

Justification : dépend surtout de la saisie quotidienne déjà stabilisée.

Fonctionnalités concernées : F13–F17.

Travail attendu :

- mois/semaine cohérents avec le nouveau système ;
- états complet/incomplet/sans saisie lisibles ;
- légende textuelle ;
- ouverture d'un jour vers Aujourd'hui ;
- états chargement, vide, erreur, hors ligne et succès.

Test manuel : changer mois/semaine, ouvrir une date, vérifier les pastilles et revenir.

### 3. Synthèse

Justification : utilise les données du calendrier et de la saisie, mais reste secondaire.

Fonctionnalités concernées : F18–F20.

Travail attendu :

- période explicite ;
- comptes globaux cohérents ;
- vue par tracker ;
- état vide et erreur ;
- aucune couleur seule.

Test manuel : comparer les comptes avec les saisies du calendrier et changer de tracker.

### 4. Réglages

Justification : écran d'accès aux préférences, sans la complexité de l'éditeur de trackers.

Fonctionnalités concernées : F30–F36.

Travail attendu :

- apparence ;
- rappel en heure 24 h ;
- autorisation notification ;
- export/import avec erreur et confirmation ;
- états chargement/erreur/succès.

Test manuel : changer le thème, enregistrer une heure, exporter, importer et tester un fichier invalide.

### 5. Trackers

Justification : écran le plus complexe et le plus risqué ; il doit venir après stabilisation des écrans principaux.

Fonctionnalités concernées : F01, F21–F29.

Travail attendu :

- navigation à trois niveaux : liste, détail du tracker, sous-catégories/statuts ;
- formulaires avec brouillon, validation, Annuler et Enregistrer ;
- confirmations cohérentes ;
- états vide/chargement/erreur/succès ;
- aucune suppression accidentelle.

Test manuel : créer un tracker, ajouter une sous-catégorie et quatre statuts, modifier, annuler puis supprimer après confirmation.

## Navigation globale

Après les écrans principaux, la navigation peut devenir :

1. Aujourd'hui ;
2. Calendrier ;
3. Synthèse ;
4. Trackers ;
5. Réglages.

Cette séparation conserve toutes les fonctionnalités Fxx tout en distinguant personnalisation et préférences.

## Fxx globales

- F03 : navigation globale.
- F33–F34 : rappel visible/notification.
- F37–F39 : stockage local, hors ligne et PWA.

Ces éléments seront intégrés aux écrans concernés puis vérifiés lors de la phase 6.

## Critères de sortie de chaque slice

- TypeScript passe.
- ESLint passe.
- Tests unitaires concernés passent.
- Test navigateur ciblé passe.
- Build passe.
- Vérification manuelle sur 320 px.
- Aucun changement de logique métier/API/modèle.
- Fonctionnalités Fxx listées conservées.

## Validation attendue

Valider cet ordre avant toute modification de code en phase 5. Si l'ordre convient, je commencerai uniquement par **Aujourd'hui**.
