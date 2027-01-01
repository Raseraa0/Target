# Taches d'implementation

## Phase 1 : socle

- [ ] **Tache 1 : Initialiser le projet PWA React/TypeScript/Vite**
  - Acceptation : projet installable, scripts de dev/build/test disponibles, structure conforme a `SPEC.md`.
  - Verification : `npm ci`, `npm run typecheck`, `npm run build`.
  - Dependances : aucune.
  - Fichiers probables : `package.json`, `vite.config.ts`, `tsconfig.json`, `src/main.tsx`.
  - Taille : M.

- [ ] **Tache 2 : Implementer le modele local et le stockage IndexedDB**
  - Acceptation : trackers, sous-categories, statuts et saisies peuvent etre lus/ecrits localement.
  - Verification : tests unitaires et integration IndexedDB verts.
  - Dependances : Tache 1.
  - Fichiers probables : `src/domain/types.ts`, `src/data/database.ts`, `src/data/repositories.ts`.
  - Taille : M.

- [ ] **Tache 3 : Implementer l'export/import JSON versionne**
  - Acceptation : export JSON valide, import valide les versions et confirme avant remplacement.
  - Verification : tests export/import, donnees validees, import invalide rejete.
  - Dependances : Tache 2.
  - Fichiers probables : `src/domain/export.ts`, `src/domain/validation.ts`.
  - Taille : M.

- [ ] **Tache 4 : Ajouter les tests du socle et verifier la construction**
  - Acceptation : tests reproductibles et pipeline local documente.
  - Verification : tests verts et build de production.
  - Dependances : Taches 1-3.
  - Fichiers probables : tests sous `tests/`, `README.md`.
  - Taille : S.

## Point de controle : socle

- [ ] Tests du stockage/export/import verts.
- [ ] Construction de production reussie.
- [ ] Application initialisable sans serveur.

## Phase 2 : configuration

- [ ] **Tache 5 : Creer les types et validateurs des trackers**
  - Acceptation : noms, couleurs, ordres, sous-categories et statuts valides selon `SPEC.md`.
  - Verification : tests de validation limites.
  - Dependances : Tache 2.
  - Fichiers probables : `src/domain/types.ts`, `src/domain/validation.ts`.
  - Taille : S.

- [ ] **Tache 6 : Implementer la gestion des trackers et sous-categories**
  - Acceptation : creer, modifier, desactiver, supprimer avec confirmation.
  - Verification : tests d'interface et integration.
  - Dependances : Tache 5.
  - Fichiers probables : feature configuration, tests.
  - Taille : L; a decouper si necessaire pendant l'implementation.

- [ ] **Tache 7 : Implementer les palettes de statuts configurables**
  - Acceptation : chaque sous-categorie possede sa propre palette, chaque statut a libelle/couleur.
  - Verification : tests de creation/modification et accessibilite.
  - Dependances : Tache 5.
  - Fichiers probables : feature configuration, tests.
  - Taille : M.

- [ ] **Tache 8 : Creer les trois trackers exemples au premier lancement**
  - Acceptation : Course, Matin et Muscu apparaisent seulement au premier lancement et restent editables.
  - Verification : test premier lancement et relancement.
  - Dependances : Taches 6-7.
  - Fichiers probables : `src/features/configuration/seed.ts`, tests.
  - Taille : S.

## Phase 3 : saisie quotidienne

- [ ] **Tache 9 : Implementer la saisie des gommettes du jour**
  - Acceptation : une gommette maximum par sous-categorie et jour, modification sans doublon.
  - Verification : tests integration et interface.
  - Dependances : Taches 6-8.
  - Fichiers probables : feature saisie, tests.
  - Taille : M.

- [ ] **Tache 10 : Implementer le commentaire quotidien**
  - Acceptation : commentaire optionnel, limite 4 000 caracteres, conservation au rechargement.
  - Verification : tests limite et persistance.
  - Dependances : Tache 9.
  - Fichiers probables : feature saisie, tests.
  - Taille : S.

- [ ] **Tache 11 : Implementer la detection des jours incomplets**
  - Acceptation : jour incomplet si une sous-categorie active manque.
  - Verification : tests calcul d'etat.
  - Dependances : Tache 9.
  - Fichiers probables : `src/domain/day-state.ts`, tests.
  - Taille : S.

## Phase 4 : consultation

- [ ] **Tache 12 : Implementer le calendrier mobile**
  - Acceptation : jours complets, incomplets et sans saisie distincts avec texte accessible.
  - Verification : tests calendrier et e2e a 320 px.
  - Dependances : Tache 11.
  - Fichiers probables : feature consultation, tests.
  - Taille : M.

- [ ] **Tache 13 : Implementer la synthese globale**
  - Acceptation : periode choisie avec comptages complets/incomplets/sans saisie.
  - Verification : tests calculs et interface.
  - Dependances : Tache 11.
  - Fichiers probables : feature consultation, tests.
  - Taille : M.

- [ ] **Tache 14 : Implementer la vue detaillee par tracker**
  - Acceptation : historique et progression d'un tracker sur une periode.
  - Verification : tests calculs et interface.
  - Dependances : Taches 11-13.
  - Fichiers probables : feature consultation, tests.
  - Taille : M.

## Phase 5 : rappels et installation

- [ ] **Tache 15 : Implementer la preference d'heure et le rappel visible**
  - Acceptation : heure configurable, rappel visible sans formulation culpabilisante.
  - Verification : tests preference et affichage des incomplets.
  - Dependances : Tache 11.
  - Fichiers probables : feature rappels, tests.
  - Taille : M.

- [ ] **Tache 16 : Implementer la notification PWA si autorisee**
  - Acceptation : autorisation explicite, notification uniquement si incomplet, secours dans l'application.
  - Verification : test navigateur/PWA et documentation des limitations.
  - Dependances : Tache 15.
  - Fichiers probables : Service Worker, feature rappels, tests.
  - Taille : M.

- [ ] **Tache 17 : Finaliser manifest, icones, hors ligne et documentation Pixel**
  - Acceptation : installation Android possible, application hors ligne, documentation complete.
  - Verification : audit PWA, test hors ligne, revue documentation.
  - Dependances : Taches 1-16.
  - Fichiers probables : `public/`, `vite.config.ts`, `docs/installation-pixel.md`.
  - Taille : M.

- [ ] **Tache 18 : Executer les tests complets, les tests e2e et la revue finale**
  - Acceptation : tous les criteres de succes de `SPEC.md` verifies.
  - Verification : lint, typecheck, tests, e2e, build et revue accessibilite.
  - Dependances : Taches 1-17.
  - Fichiers probables : tests, CI si approuvee, documentation.
  - Taille : M.

## Point de controle : parcours principal

- [ ] Creer un tracker configurable.
- [ ] Saisir une journee complete.
- [ ] Retrouver la saisie dans calendrier et syntheses.
- [ ] Exporter puis reimporter les donnees.

## Point de controle : livraison

- [ ] Fonctionnement hors ligne verifie.
- [ ] Notifications testees sur Chrome Android avec limites documentees.
- [ ] Accessibilite mobile verifiee a 320 px.
- [ ] Documentation d'installation approuvee.
