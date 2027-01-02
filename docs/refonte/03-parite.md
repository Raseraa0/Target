# Phase 6 - Parité fonctionnelle et vérification finale

Date : 2027-01-02

## Mise à jour après reprise de la phase 5

Les écrans Calendrier, Synthèse, Réglages et Trackers ont été repris visuellement après la première phase 6. Les contrôles, états et parcours existants restent inchangés. Les validations automatisées ont été relancées avec succès.

## 1. Statuts

- **Vérifiée** : présence confirmée par code, test automatisé ou build.
- **À tester** : présence confirmée dans le code, mais elle doit être vérifiée sur le Pixel réel ou dans une condition non automatisée.
- **Manquante** : aucun emplacement ou comportement trouvé.

## 2. Parité F01-F39

| ID | Fonctionnalité | Nouvel emplacement | Statut | Justification |
|---|---|---|---|---|
| F01 | Initialiser les trackers exemples | `src/features/configuration/seed.ts` | Vérifiée | Test E2E premier lancement |
| F02 | Afficher trackers actifs et sous-catégories | Aujourd'hui | Vérifiée | Test E2E |
| F03 | Navigation principale | Navigation globale | Vérifiée | Test E2E |
| F04 | Sélectionner une date | Aujourd'hui | Vérifiée | Test E2E |
| F05 | Jour précédent/suivant | Aujourd'hui | Vérifiée | Test E2E |
| F06 | Revenir à aujourd'hui | Aujourd'hui | Vérifiée | Test E2E |
| F07 | Choisir/désélectionner une gommette | Aujourd'hui | Vérifiée | Test E2E |
| F08 | Calculer l'état du jour | Aujourd'hui | Vérifiée | Test unitaire + affichage |
| F09 | Afficher les trackers incomplets | Aujourd'hui | À tester | Code présent, test manuel sur Pixel |
| F10 | Afficher les libellés des statuts | Aujourd'hui | Vérifiée | Test E2E et rendu 320 px |
| F11 | Saisir un commentaire | Aujourd'hui | À tester | Formulaire présent, persistance manuelle à confirmer |
| F12 | Persister le commentaire au blur | Aujourd'hui | À tester | Code présent, test navigateur dédié manquant |
| F13 | Calendrier mensuel | Calendrier | Vérifiée | Test E2E |
| F14 | Calendrier hebdomadaire | Calendrier | Vérifiée | Test E2E |
| F15 | Navigation mois/semaine | Calendrier | Vérifiée | Test E2E |
| F16 | Ouvrir une date depuis le calendrier | Calendrier -> Aujourd'hui | Vérifiée | Test E2E |
| F17 | Couleur moyenne des trackers | Calendrier | À tester | Code présent, test manuel visuel |
| F18 | Comptes jours complets/incomplets | Synthèse | Vérifiée | Test E2E |
| F19 | Comptages par sous-catégorie | Synthèse | À tester | Code présent, comparaison manuelle nécessaire |
| F20 | Sélectionner un tracker | Synthèse | À tester | Contrôle présent, test manuel nécessaire |
| F21 | Créer un tracker | Trackers | Vérifiée | Test E2E |
| F22 | Modifier tracker | Trackers | À tester | Code présent, test navigateur dédié manquant |
| F23 | Supprimer tracker avec confirmation | Trackers | À tester | Confirmation native, test Pixel nécessaire |
| F24 | Créer une sous-catégorie | Trackers | Vérifiée | Test E2E |
| F25 | Modifier nom/ordre sous-catégorie | Trackers | À tester | Code présent, test navigateur dédié manquant |
| F26 | Supprimer sous-catégorie | Trackers | À tester | Confirmation native, test Pixel nécessaire |
| F27 | Créer un statut | Trackers | À tester | Code présent, test navigateur dédié manquant |
| F28 | Modifier statut | Trackers | À tester | Code présent, test navigateur dédié manquant |
| F29 | Supprimer statut | Trackers | À tester | Confirmation native, test Pixel nécessaire |
| F30 | Mode sombre | Réglages | Vérifiée | Test E2E + rendu navigateur |
| F31 | Heure du rappel | Réglages | Vérifiée | Test E2E format 24 h |
| F32 | Autorisation notification | Réglages | À tester | Dépend des autorisations Chrome/Android |
| F33 | Rappel visible | Global | À tester | Nécessite attente à l'heure configurée |
| F34 | Notification système | Global | À tester | Dépend de Chrome/Android et autorisation |
| F35 | Export JSON | Réglages | À tester | Fichier réel à vérifier sur Pixel |
| F36 | Import JSON | Réglages | À tester | Import réel et fichier invalide à vérifier |
| F37 | Stockage IndexedDB | Global | Vérifiée | Tests unitaires Dexie |
| F38 | Hors ligne après installation | PWA | À tester | Build PWA réussi, test réel sur Pixel requis |
| F39 | Installation PWA Android | PWA | À tester | Documentation présente, installation réelle requise |

Aucune fonctionnalité Fxx de l'inventaire n'est marquée manquante.

## 3. Audit accessibilité

### Vérifié automatiquement

- Tous les statuts ont un libellé visible et un état `aria-pressed`.
- La navigation expose son état courant.
- Les boutons principaux ont des noms accessibles.
- Le focus visible existe.
- `prefers-reduced-motion` est pris en compte.
- Aucun débordement du corps à 320 px au mode normal.
- Toutes les cibles principales ont été portées à au moins 48 px.

### Écarts corrigés

- Les boutons du calendrier utilisent maintenant une grille interne à 48 px avec défilement horizontal contenu.
- Les segments mois/semaine, les champs et les boutons de réglages utilisent au moins 48 px.
- La taille de police doublée a été testée : les écrans se reflowent sans débordement du corps.
- La légende du calendrier contient désormais les trois états en texte.
- Les trois boutons de navigation du calendrier ont été portés à 48 x 48 px.
- Les écrans reflowent à 200 % de taille de police sur 320 px sans débordement du corps.
- Aucun bouton rendu n'est sans nom accessible dans les quatre écrans.

### À vérifier sur le Pixel

- Ordre de lecture TalkBack.
- Contraste réel sous lumière forte.
- Police système maximale.
- Navigation au clavier/switch access.
- Accessibilité du sélecteur de couleur natif.

## 4. Audit performance

- Build PWA réussi.
- Bundle JavaScript produit : environ 352 kB, environ 110 kB gzip.
- CSS produit : environ 27 kB, environ 5.7 kB gzip.
- Aucun appel réseau externe ajouté.
- IndexedDB reste local.
- Aucun avertissement console observé lors de l'audit navigateur.

Amélioration recommandée mais hors périmètre de la phase actuelle : découper `src/App.tsx`, dont la taille reste élevée.

## 5. Audit cohérence

- Direction visuelle retenue : Signaux du jour.
- Navigation à quatre destinations conservée.
- Couleur toujours accompagnée d'un libellé.
- Mode clair/sombre disponible.
- États de chargement, erreur et vide ajoutés au parcours principal.
- Prototype temporaire retiré.
- Aucun changement de logique métier, d'API ou de modèle de données.

## 6. Petits écrans, grandes polices et mode sombre

| Contrôle | 320 px | 375 px | Police 200 % | Mode sombre |
|---|---|---|---|---|
| Aujourd'hui | Vérifié | Vérifié | Vérifié | Vérifié |
| Calendrier | Vérifié | Vérifié | Vérifié | À tester |
| Synthèse | Vérifié | Vérifié | Vérifié | À tester |
| Réglages | Vérifié | Vérifié | Vérifié | Vérifié |
| Trackers | À tester | À tester | À tester | À tester |

## 7. Vérifications manuelles finales à effectuer sur le Google Pixel 11

### Installation et démarrage

- [ ] Installer la PWA depuis Chrome Android.
- [ ] Ouvrir l'application depuis le lanceur.
- [ ] Vérifier le mode plein écran et les zones de sécurité.
- [ ] Fermer puis rouvrir l'application.
- [ ] Tester hors ligne après installation.
- [ ] Vérifier l'état après mise à jour PWA.

### Aujourd'hui

- [ ] Choisir/désélectionner chaque statut.
- [ ] Vérifier que couleur, libellé, coche et état restent lisibles.
- [ ] Naviguer avec les flèches précédent/suivant.
- [ ] Choisir une date passée, présente et future.
- [ ] Revenir à aujourd'hui.
- [ ] Ajouter un commentaire jusqu'à 4000 caractères.
- [ ] Quitter/revenir puis recharger : saisie et commentaire sont conservés.
- [ ] Vérifier les trackers incomplets.

### Calendrier

- [ ] Naviguer mois précédent/suivant.
- [ ] Basculer mois/semaine.
- [ ] Vérifier complet/incomplet/sans saisie.
- [ ] Ouvrir une date depuis le calendrier.
- [ ] Vérifier les pastilles et la légende textuelle.

### Synthèse

- [ ] Vérifier les comptes du mois avec les saisies.
- [ ] Choisir chaque tracker.
- [ ] Vérifier les comptages par sous-catégorie.
- [ ] Vérifier l'état vide sur une base vierge.

### Trackers

- [ ] Créer un tracker.
- [ ] Modifier son nom et sa couleur.
- [ ] Ajouter une sous-catégorie.
- [ ] Modifier son nom et son ordre.
- [ ] Créer plusieurs statuts avec libellés/couleurs.
- [ ] Modifier et réordonner les statuts.
- [ ] Supprimer un statut après confirmation.
- [ ] Supprimer une sous-catégorie après confirmation.
- [ ] Supprimer un tracker après confirmation.
- [ ] Vérifier que les données historiques concernées sont bien supprimées.

### Réglages

- [ ] Activer/désactiver le mode sombre.
- [ ] Reprendre l'application après changement de thème.
- [ ] Configurer une heure de rappel.
- [ ] Autoriser les notifications.
- [ ] Refuser les notifications et vérifier le rappel visible.
- [ ] Attendre l'heure configurée avec l'application ouverte.
- [ ] Vérifier qu'un jour complet ne déclenche pas de rappel.
- [ ] Exporter un JSON.
- [ ] Réimporter ce JSON dans une autre copie/réinitialisation.
- [ ] Tester un fichier JSON invalide.
- [ ] Vérifier que l'import annule correctement si l'utilisateur refuse.

### Accessibilité et ergonomie Pixel

- [ ] Utiliser TalkBack sur les cinq écrans.
- [ ] Vérifier l'ordre de lecture des trackers et statuts.
- [ ] Tester avec la police système maximale.
- [ ] Tester en mode sombre.
- [ ] Tester à 320 px et en orientation paysage.
- [ ] Vérifier que tous les contrôles sont utilisables au pouce.
- [ ] Vérifier les zones de sécurité Android.

## 8. Résultat final

Fonctionnalités manquantes : aucune.

Fonctionnalités à tester sur matériel réel : F09, F11, F12, F17, F19, F20, F22–F29, F32–F36, F38–F39.

La phase 6 est prête pour validation après vos tests manuels sur Pixel.
