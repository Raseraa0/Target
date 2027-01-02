# Phase 1 - Inventaire complet

Date d'analyse : 2027-01-02

## 1. Périmètre et méthode

Cette analyse porte sur les fichiers du dépôt utiles au produit, au code, aux tests et à la documentation. Les dépendances installées dans `node_modules/`, les artefacts générés dans `dist/` et les sorties temporaires sont volontairement exclus de l'analyse fonctionnelle, car ils ne constituent pas les sources du produit. Le dépôt contient également des fichiers `.url` dans `docs/refonte/captures/` et `docs/refonte/inspiration/` : ce sont des raccourcis Internet vers des pièces jointes Discord, pas des images locales.

Sources principales :

- [README.md](../../README.md)
- [SPEC.md](../../SPEC.md)
- [CAPABILITY_MAP.md](../../CAPABILITY_MAP.md)
- [package.json](../../package.json)
- [vite.config.ts](../../vite.config.ts)
- [src/App.tsx](../../src/App.tsx)
- [src/styles.css](../../src/styles.css)
- [src/main.tsx](../../src/main.tsx)
- [src/components/Icon.tsx](../../src/components/Icon.tsx)
- [src/domain/types.ts](../../src/domain/types.ts)
- [src/domain/calendar.ts](../../src/domain/calendar.ts)
- [src/domain/day-state.ts](../../src/domain/day-state.ts)
- [src/data/database.ts](../../src/data/database.ts)
- [src/data/repositories.ts](../../src/data/repositories.ts)
- [src/features/configuration/seed.ts](../../src/features/configuration/seed.ts)
- [tests/](../../tests/)
- [e2e/app.spec.ts](../../e2e/app.spec.ts)
- [docs/installation-pixel.md](../installation-pixel.md)
- [docs/notifications-pwa.md](../notifications-pwa.md)
- [Prompt initial.md](../../Prompt%20initial.md)
- [Prompt refonte.md](../../Prompt%20refonte.md)

## 2. Technologie

- Application web installable Android : PWA via `vite-plugin-pwa`.
- React 19.2.
- TypeScript 5.9 en mode strict.
- Vite 7.2.
- CSS natif dans `src/styles.css`.
- IndexedDB via Dexie 4.2.1.
- Tests unitaires/intégration : Vitest 4.
- Tests navigateur : Playwright 1.57.
- Lint : ESLint 9 avec TypeScript, React Hooks et React Refresh.
- Déploiement : GitHub Actions vers GitHub Pages, dans `.github/workflows/deploy-pages.yml`.
- Hébergement déclaré : PWA publiée sous `/Target/` grâce à `base: "/Target/"`.
- Aucun framework UI, aucun système de composants externe, aucune bibliothèque d'animation.

## 3. Architecture

Architecture actuelle simple, orientée composant unique :

```text
src/main.tsx
  -> src/App.tsx
       -> état React local
       -> repositories Dexie
       -> règles de domaine
       -> styles globaux

src/domain/
  types.ts : modèle de données
  calendar.ts : dates, semaines, mois, couleur moyenne
  day-state.ts : état complet/incomplet/sans saisie

src/data/
  database.ts : schéma IndexedDB
  repositories.ts : CRUD et import/export

src/features/configuration/seed.ts
  : données exemples du premier lancement
```

L'application ne possède pas de routeur. La navigation est un état local `onglet` dans `src/App.tsx`. Tout l'affichage et une grande partie des interactions sont concentrés dans ce fichier de 1253 lignes. Les composants réutilisables sont limités à `Icon` et aux éléments HTML/CSS du fichier principal.

### Dépendances UI

- HTML natif : boutons, formulaires, `input`, `textarea`, `select`, `<details>`, `<dialog>` natif absent.
- Icônes SVG maison dans `src/components/Icon.tsx`.
- CSS global avec variables racine et sélecteur `:root[data-theme="sombre"]`.
- Aucun composant tiers de formulaire, navigation, modal ou thème.

## 4. Fichiers analysés

| Fichier | Rôle |
|---|---|
| `src/main.tsx` | Point d'entrée React/StrictMode et chargement CSS |
| `src/App.tsx` | Écrans, navigation, formulaires, appels aux dépôts et état local |
| `src/styles.css` | Styles globaux, thème clair/sombre, responsive |
| `src/components/Icon.tsx` | Icônes SVG locales |
| `src/domain/types.ts` | Interfaces métier |
| `src/domain/calendar.ts` | Calculs de dates et couleur moyenne |
| `src/domain/day-state.ts` | Calcul de l'état d'une journée |
| `src/data/database.ts` | Schéma Dexie/IndexedDB |
| `src/data/repositories.ts` | Dépôts, suppression en cascade, import/export |
| `src/features/configuration/seed.ts` | Initialisation des trackers exemples |
| `tests/calendar.test.ts` | Calculs calendrier |
| `tests/calendar-average.test.ts` | Calcul couleur moyenne |
| `tests/day-state.test.ts` | États de journée |
| `tests/database.test.ts` | Dépôts, suppression et import/export |
| `e2e/app.spec.ts` | Parcours navigateur principaux |
| `vite.config.ts` | Build, PWA et base GitHub Pages |
| `index.html` | Métadonnées PWA et point d'entrée HTML |
| `package.json` | Scripts et dépendances |
| `package-lock.json` | Versions exactes |
| `tsconfig.app.json` | TypeScript strict côté application |
| `tsconfig.json` | Références TypeScript |
| `tsconfig.node.json` | Configuration TypeScript Vite |
| `eslint.config.js` | Règles lint |
| `vitest.config.ts` | Configuration Vitest |
| `playwright.config.ts` | Configuration Playwright |
| `.github/workflows/deploy-pages.yml` | CI/lint/typecheck/tests/build puis déploiement |
| `README.md` | Vue d'ensemble, commandes et sauvegarde |
| `SPEC.md` | Spécification produit et hypothèses |
| `CAPABILITY_MAP.md` | Capacités et dépendances |
| `docs/installation-pixel.md` | Installation PWA sur Pixel |
| `docs/notifications-pwa.md` | Limites Android/Chrome des notifications |
| `Prompt initial.md` | Demande initiale produit |
| `Prompt refonte.md` | Cadre de la refonte |

## 5. Écrans, modales et menus

### Écrans

| Écran | Fichier | Déclencheur/navigation |
|---|---|---|
| Aujourd'hui / saisie quotidienne | `src/App.tsx` | Onglet `Aujourd'hui`, onglet initial |
| Calendrier mois/semaine | `src/App.tsx` | Onglet `Calendrier` |
| Synthèse du mois / vue par tracker | `src/App.tsx` | Onglet `Synthèse` |
| Configuration des trackers | `src/App.tsx` | Onglet `Réglages` puis vue `Configuration` |
| Réglages | `src/App.tsx` | Onglet `Réglages` puis vue `Réglages` |

Il n'existe pas de routing URL. Le changement d'écran est seulement un état React local.

### Modales, feuilles et surfaces temporaires

- Aucun composant modal personnalisé.
- Confirmations de suppression/import : `window.confirm()` natif.
- Sélecteur de date : `<input type="date">` natif.
- Sélecteur de fichier : `<input type="file">` natif masqué, enveloppé par un label.
- Aide aux statuts : `<details>`/`<summary>`, non modale.
- Rappel visible : `<aside role="status">` dans le contenu principal.

### Menus et commandes

- Navigation principale fixe en bas : Aujourd'hui, Calendrier, Synthèse, Réglages.
- Segmentation Mois/Semaine.
- Bouton bascule Configuration/Réglages.
- Boutons précédent/suivant et Aujourd'hui pour la saisie.
- Boutons précédent/suivant et Aujourd'hui pour le calendrier.
- Sélecteur de tracker dans la synthèse.
- Sélecteur de tracker dans la configuration.
- Boutons d'ajout, modification et suppression dans l'éditeur.

## 6. Fonctionnalités numérotées

| ID | Fonctionnalité | Écran | Source |
|---|---|---|---|
| F01 | Initialiser au premier lancement trois trackers exemples : Course, Matin, Muscu | Au démarrage | `src/features/configuration/seed.ts` |
| F02 | Afficher les trackers actifs et leurs sous-catégories | Aujourd'hui | `src/App.tsx` |
| F03 | Naviguer entre Aujourd'hui, Calendrier, Synthèse et Réglages | Navigation globale | `src/App.tsx` |
| F04 | Sélectionner une date suivie passée, présente ou future | Aujourd'hui | `src/App.tsx` |
| F05 | Naviguer jour par jour avec précédent/suivant | Aujourd'hui | `src/App.tsx` |
| F06 | Revenir à la date locale du jour | Aujourd'hui | `src/App.tsx` |
| F07 | Choisir/désélectionner une gommette de statut par sous-catégorie | Aujourd'hui | `src/App.tsx`, `src/data/repositories.ts` |
| F08 | Calculer et afficher Jour complet, À compléter ou Sans saisie | Aujourd'hui | `src/App.tsx`, `src/domain/day-state.ts` |
| F09 | Afficher les trackers incomplets du jour sélectionné | Aujourd'hui | `src/App.tsx` |
| F10 | Afficher les libellés des statuts possibles | Aujourd'hui | `src/App.tsx` |
| F11 | Saisir un commentaire quotidien jusqu'à 4000 caractères | Aujourd'hui | `src/App.tsx`, `src/data/repositories.ts` |
| F12 | Persister automatiquement le commentaire au blur | Aujourd'hui | `src/App.tsx` |
| F13 | Afficher un calendrier mensuel sur 42 cases | Calendrier | `src/App.tsx`, `src/domain/calendar.ts` |
| F14 | Afficher une vue calendrier hebdomadaire | Calendrier | `src/App.tsx`, `src/domain/calendar.ts` |
| F15 | Naviguer mois/semaine précédente/suivante | Calendrier | `src/App.tsx` |
| F16 | Ouvrir la saisie d'une date depuis le calendrier | Calendrier -> Aujourd'hui | `src/App.tsx` |
| F17 | Afficher la couleur moyenne des statuts d'un tracker dans le calendrier | Calendrier | `src/App.tsx`, `src/domain/calendar.ts` |
| F18 | Présenter les jours complets/incomplets saisis du mois courant | Synthèse | `src/App.tsx` |
| F19 | Présenter les comptages de statuts par sous-catégorie pour un tracker | Synthèse | `src/App.tsx` |
| F20 | Sélectionner un tracker dans la synthèse | Synthèse | `src/App.tsx` |
| F21 | Créer un tracker avec nom et couleur | Configuration | `src/App.tsx` |
| F22 | Modifier le nom et la couleur d'un tracker | Configuration | `src/App.tsx` |
| F23 | Supprimer un tracker et ses données historiques après confirmation | Configuration | `src/App.tsx`, `src/data/repositories.ts` |
| F24 | Créer une sous-catégorie pour un tracker | Configuration | `src/App.tsx` |
| F25 | Modifier le nom et l'ordre d'une sous-catégorie | Configuration | `src/App.tsx` |
| F26 | Supprimer une sous-catégorie et ses données historiques après confirmation | Configuration | `src/App.tsx`, `src/data/repositories.ts` |
| F27 | Créer un statut avec libellé/couleur pour une sous-catégorie | Configuration | `src/App.tsx` |
| F28 | Modifier le libellé, la couleur et l'ordre d'un statut | Configuration | `src/App.tsx` |
| F29 | Supprimer un statut après confirmation | Configuration | `src/App.tsx`, `src/data/repositories.ts` |
| F30 | Activer/désactiver le mode sombre | Réglages | `src/App.tsx` |
| F31 | Configurer l'heure du rappel | Réglages | `src/App.tsx` |
| F32 | Demander l'autorisation de notification système | Réglages | `src/App.tsx` |
| F33 | Afficher un rappel visible si des éléments restent à compléter | Global | `src/App.tsx` |
| F34 | Envoyer une notification système lorsque l'autorisation est accordée | Global | `src/App.tsx` |
| F35 | Exporter toutes les données locales dans un JSON | Réglages | `src/App.tsx`, `src/data/repositories.ts` |
| F36 | Importer et remplacer les données locales après confirmation | Réglages | `src/App.tsx`, `src/data/repositories.ts` |
| F37 | Conserver les données localement dans IndexedDB | Global | `src/data/database.ts`, `src/data/repositories.ts` |
| F38 | Faire fonctionner l'application hors ligne après installation | PWA | `vite.config.ts`, `dist/` généré |
| F39 | Installer l'application comme PWA Android | PWA | `vite.config.ts`, `index.html`, `docs/installation-pixel.md` |

Fonctionnalités documentées dans `SPEC.md` mais non présentes dans l'interface/implémentation analysée :

| Fonctionnalité documentée | Statut dans cette analyse |
|---|---|
| Activer/désactiver un tracker ou une sous-catégorie | Modèle présent (`active`), aucune interface ni dépôt de bascule trouvé |
| Réinitialiser l'application | Documenté dans `SPEC.md`, aucun écran/commande trouvé |
| Validation structurelle complète des imports | Seule la version `1` est vérifiée ; aucune validation exhaustive des données trouvée |
| Notifications de fond garanties | Non garanti ; implémentation seulement dans l'intervalle de la page ouverte |

## 7. Carte de navigation

```mermaid
flowchart TD
  A[Lancement PWA] --> B[Chargement IndexedDB]
  B --> C[Aujourd'hui]

  C -->|navigation fixe| D[Calendrier]
  C -->|navigation fixe| E[Synthèse]
  C -->|navigation fixe| F[Réglages]

  D -->|Ouvrir une date| C
  D -->|Mois/Semaine| D

  E -->|Choisir tracker| E

  F -->|Configuration / Réglages| G[Configuration trackers]
  F -->|Configuration / Réglages| H[Préférences]
  G -->|Créer/modifier/supprimer| G
  H -->|Thème/Rappel/Export/Import| H

  C -->|Sélecteur date| C
  C -->|Statut| C
  C -->|Commentaire| C
```

### Parcours principaux

1. **Saisie quotidienne**
   1. Ouvrir l'application.
   2. Vérifier la date.
   3. Choisir une gommette pour chaque sous-catégorie.
   4. Ajouter un commentaire.
   5. Quitter/recharger : les données sont locales.

2. **Correction d'une journée**
   1. Aller dans Calendrier.
   2. Ouvrir une date.
   3. Modifier ou désélectionner une gommette.

3. **Création d'un tracker**
   1. Aller dans Réglages.
   2. S'assurer d'être en Configuration.
   3. Créer un tracker.
   4. Sélectionner le tracker.
   5. Ajouter des sous-catégories.
   6. Ajouter des statuts à chaque sous-catégorie.

4. **Consultation**
   1. Aller dans Synthèse.
   2. Lire les comptes du mois.
   3. Choisir un tracker et lire ses statuts.
   4. Aller dans Calendrier pour situer les jours.

5. **Sauvegarde/restauration**
   1. Aller dans Réglages.
   2. Exporter JSON.
   3. Pour restaurer, choisir Importer JSON puis confirmer le remplacement.

## 8. États de chaque écran

Les états sont décrits à partir du code. L'application ne possède pas de couche de chargement/erreur explicite autour de IndexedDB.

| Écran | Vide | Chargement | Erreur | Hors ligne | Succès |
|---|---|---|---|---|---|
| Aujourd'hui | Aucun tracker actif : aucun article affiché, pas d'état vide explicite. Avec tracker mais aucune sous-catégorie : article vide. | Pendant `chargerDonnees()`, le tableau est initialement vide ; aucun indicateur. | Aucune capture d'erreur/affichage. L'échec IndexedDB peut laisser l'écran vide ou produire une erreur non gérée. | Données locales disponibles après chargement initial ; aucune bannière hors ligne. | Trackers, sous-catégories, statuts, commentaire et état du jour affichés |
| Calendrier | Aucun tracker : toutes les dates peuvent être `sans-saisie`, mais aucune indication dédiée. | Utilise les données déjà chargées ; aucun indicateur dédié. | Aucun état d'erreur. | Fonctionne avec les données locales ; aucune indication hors ligne. | Grille mois/semaine avec état et pastilles |
| Synthèse | Aucun tracker actif : sélecteur vide ; aucune synthèse dédiée. | Données déjà chargées ; aucun indicateur. | Aucun état d'erreur. | Fonctionne avec les données locales ; aucune indication hors ligne. | Comptages du mois et statuts par tracker |
| Configuration | Aucun tracker : aucun choix, aucun message ; formulaire nouveau tracker disponible. | Données déjà chargées ; aucun indicateur. | Erreurs base/formulaires non captées ; suppression utilise `confirm`. | Fonctionne avec les données locales ; aucune indication hors ligne. | Tracker, sous-catégories et statuts éditables |
| Réglages | Non applicable : commandes statiques. | Aucun indicateur pour export/import. | JSON invalide ou import échoué : exception non gérée dans le gestionnaire asynchrone. | Export/import utilisent les données locales ; aucune indication hors ligne. | Mode sombre, rappel, export/import visibles |

## 9. Permissions, notifications, authentification, paiements et réglages

### Permissions

- Notification système : demandée explicitement dans `activerRappel()`.
- Aucun autre accès de permission trouvé.

### Notifications

- Rappel visible toutes les minutes tant que la page est ouverte, à l'heure configurée.
- Notification système si `Notification.permission === "granted"`.
- Heure stockée dans `localStorage`.
- Marqueur quotidien `rappel-envoye-AAAA-MM-DD` dans `localStorage`.
- Aucun service worker métier d'envoi différé trouvé.
- Les limites Chrome/Android sont documentées dans `docs/notifications-pwa.md`.

### Authentification

- Aucun compte, aucun identifiant utilisateur, aucun serveur.
- Les données restent sur l'appareil dans IndexedDB.

### Paiements

- Aucun paiement, abonnement ou achat intégré.

### Réglages

- Mode sombre.
- Heure de rappel.
- Autorisation notifications.
- Export/import JSON.

## 10. Détection des problèmes d'architecture immédiatement visibles

Ce sont des constats d'inventaire, pas une modification :

- `src/App.tsx` concentre écrans, navigation, formulaires, appels aux données et logique de rappel.
- `src/styles.css` concentre tous les styles dans un seul fichier global.
- Les mises à jour de champs de configuration appellent directement les dépôts puis rechargent toutes les données.
- Plusieurs boutons de modification sont de la taille minimale variable et certaines zones utilisent des valeurs de style directement dans les composants.
- Aucun état de chargement, erreur ou vide explicite n'est porté par l'interface.
- L'interface n'utilise pas de routeur ni d'URL pour les écrans.
- Le statut actif/désactivé existe dans le modèle mais n'a pas de commande d'interface.

## 11. Zones que je n'ai pas pu analyser

- Les captures dans `docs/refonte/captures/` ne sont pas disponibles comme fichiers images : seules des références `.url` sont présentes.
- Les inspirations dans `docs/refonte/inspiration/` ne sont pas disponibles comme fichiers images : seules des références `.url` sont présentes.
- Je n'ai pas pu vérifier visuellement l'application sur un Pixel physique.
- Je n'ai pas exécuté les tests/e2e dans cette phase d'inventaire ; ils seront vérifiés dans les phases suivantes.
- Je n'ai pas vérifié l'exécution réelle de l'installation PWA sur Chrome Android.
- Je n'ai pas vérifié les notifications en arrière-plan sur un Pixel réel.
- La sortie PWA générée dans `dist/` a été identifiée mais n'est pas considérée comme source; elle est exclue de l'analyse éditoriale.
- Les dépendances dans `node_modules/` n'ont pas été analysées fichier par fichier.

## 12. Validation de la phase 1

Cette phase est documentaire et ne modifie aucun code applicatif ni logique métier. Elle fournit une base pour la phase 2, qui devra reprendre les écrans, états et fonctionnalités ci-dessus.
