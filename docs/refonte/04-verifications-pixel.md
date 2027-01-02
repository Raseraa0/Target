# Vérifications manuelles - Google Pixel 11

Date : 2027-01-02

## 1. Préparation

1. Installer ou mettre à jour la PWA depuis Chrome Android.
2. Vérifier que l'application est ouverte depuis le lanceur Android.
3. Préparer une sauvegarde JSON exportée avant les tests destructifs.
4. Noter chaque résultat : OK, À corriger ou Non testé.

URL de référence : `https://raseraa0.github.io/Target/`

## 2. Installation et PWA

| Test | Résultat attendu |
|---|---|
| Installer depuis Chrome | L'application propose une installation et apparaît dans le lanceur |
| Ouvrir depuis le lanceur | Aucun onglet Chrome visible, écran plein PWA |
| Fermer puis rouvrir | Les données restent présentes |
| Couper le réseau | L'application déjà installée reste utilisable |
| Réactiver le réseau | La PWA reprend normalement |

Résultat : ____________________

## 3. Aujourd'hui

| Test | Résultat attendu |
|---|---|
| Date du jour | Date locale affichée correctement |
| Saisir chaque statut | Couleur, libellé, coche et état sélectionné restent visibles |
| Désélectionner | Une seconde pression retire la gommette |
| Jour précédent/suivant | La date change et les saisies correspondantes s'affichent |
| Sélecteur de date | Une date passée/future peut être choisie |
| Bouton Aujourd'hui | Retour immédiat à la date locale |
| Commentaire | Jusqu'à 4000 caractères, sauvegarde au départ du champ |
| Recharger | Statuts et commentaire sont conservés |
| Statut global | Jour complet/incomplet/sans saisie cohérent |

Résultat : ____________________

## 4. Calendrier

| Test | Résultat attendu |
|---|---|
| Vue mois | Grille lisible à 320 px |
| Vue semaine | Sept jours lisibles |
| Navigation | Mois/semaine précédent/suivant fonctionnent |
| États | Complet, à compléter et aucune saisie sont distingués |
| Pastilles | Les couleurs correspondent aux trackers |
| Légende | Les trois états ont un libellé visible |
| Ouvrir une date | Le calendrier ouvre la saisie de cette date |

Résultat : ____________________

## 5. Synthèse

| Test | Résultat attendu |
|---|---|
| Période | Mois analysé clairement affiché |
| Comptes globaux | Complet/incomplet correspondent aux saisies |
| Sélecteur tracker | Chaque tracker peut être choisi |
| Comptages | Chaque statut affiche le bon nombre |
| État vide | Message utile lorsqu'il n'y a aucune saisie |

Résultat : ____________________

## 6. Trackers

| Test | Résultat attendu |
|---|---|
| Créer un tracker | Tracker visible immédiatement |
| Modifier nom/couleur | Modification conservée après rechargement |
| Ajouter sous-catégorie | Sous-catégorie visible et sélectionnable |
| Modifier nom/ordre | Ordre et nom conservés |
| Ajouter statuts | Libellé/couleur enregistrés |
| Modifier statuts | Libellé/couleur/ordre conservés |
| Supprimer statut | Confirmation explicite puis suppression |
| Supprimer sous-catégorie | Confirmation et données historiques concernées |
| Supprimer tracker | Confirmation et données historiques concernées |

Résultat : ____________________

## 7. Réglages

| Test | Résultat attendu |
|---|---|
| Mode sombre | Contraste lisible, état conservé après rechargement |
| Heure du rappel | Affichage 24 h et confirmation |
| Autoriser notifications | Chrome demande/retient l'autorisation |
| Refuser notifications | Aucun blocage, rappel visible toujours disponible |
| Rappel visible | Affiché à l'heure configurée si des éléments restent |
| Jour complet | Aucun rappel visible au moment prévu |
| Export JSON | Téléchargement JSON exploitable |
| Import JSON valide | Confirmation puis remplacement des données |
| Import JSON invalide | Message d'erreur, données actuelles conservées |
| Annuler import | Aucune donnée modifiée |

Résultat : ____________________

## 8. Accessibilité et ergonomie

| Test | Résultat attendu |
|---|---|
| TalkBack | Tous les boutons ont un nom et un état compréhensible |
| Ordre TalkBack | Parcours logique : date, trackers, statuts, commentaire |
| Police maximale Android | Aucun texte essentiel coupé |
| Mode sombre | Aucun texte secondaire illisible |
| 320 px | Aucun défilement horizontal inattendu |
| Paysage | Contenu reflow sans contrôle inaccessible |
| Pouce | Actions fréquentes atteignables en bas |
| Zones Android | Statut/barre système/home indicator jamais masqués |

Résultat : ____________________

## 9. Cas de reprise

| Test | Résultat attendu |
|---|---|
| Application interrompue | Saisie reprise sans perte |
| Rotation écran | État conservé |
| Retour navigateur Android | Navigation cohérente |
| Réseau coupé pendant usage | Données locales restent utilisables |
| Import/export | Sauvegarde restaurée intégralement |

Résultat : ____________________

## 10. Synthèse finale

- Fonctionnalités bloquantes : ____________________
- Incohérences visuelles : ____________________
- Problèmes d'accessibilité : ____________________
- Données perdues : ____________________
- Décision : Prêt / À corriger

Référence détaillée : [03-parite.md](03-parite.md)
