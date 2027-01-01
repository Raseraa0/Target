# Plan d'implementation : Suivi quotidien 2027

## Vue d'ensemble

Construire une PWA installable sur Android/Pixel, mobile-first, dont toutes les données restent locales dans IndexedDB. Le projet sera developpe par tranches verticales : socle technique et stockage, puis configuration, saisie quotidienne, consultation, rappels et installation PWA. Chaque tranche sera verifiee avant la suivante.

## Decisions d'architecture

- React + TypeScript + Vite pour une PWA simple a installer et maintenir.
- IndexedDB via Dexie pour persister localement les donnees sans serveur.
- Architecture par fonctionnalites dans `src/features/`.
- Types metier centralises dans `src/domain/`.
- Import/export JSON versionne avec validation avant modification.
- Dates calendaire au format `AAAA-MM-DD`, sans conversion UTC.
- Service Worker gere via `vite-plugin-pwa`.
- Notifications traitees comme une fonctionnalite optionnelle avec rappel visible en secours.
- Textes visibles en francais ; noms techniques en anglais.

## Liste des taches

### Phase 1 : socle

- [ ] Tache 1 : Initialiser le projet PWA React/TypeScript/Vite.
- [ ] Tache 2 : Implementer le modele local et le stockage IndexedDB.
- [ ] Tache 3 : Implementer l'export/import JSON versionne.
- [ ] Tache 4 : Ajouter les tests du socle et verifier la construction.

### Phase 2 : configuration

- [ ] Tache 5 : Creer les types et validateurs des trackers.
- [ ] Tache 6 : Implementer la gestion des trackers et sous-categories.
- [ ] Tache 7 : Implementer les palettes de statuts configurables.
- [ ] Tache 8 : Creer les trois trackers exemples au premier lancement.

### Phase 3 : saisie quotidienne

- [ ] Tache 9 : Implementer la saisie des gommettes du jour.
- [ ] Tache 10 : Implementer le commentaire quotidien.
- [ ] Tache 11 : Implementer la detection des jours incomplets.

### Phase 4 : consultation

- [ ] Tache 12 : Implementer le calendrier mobile.
- [ ] Tache 13 : Implementer la synthese globale.
- [ ] Tache 14 : Implementer la vue detaillee par tracker.

### Phase 5 : rappels et installation

- [ ] Tache 15 : Implementer la preference d'heure et le rappel visible.
- [ ] Tache 16 : Implementer la notification PWA si autorisee.
- [ ] Tache 17 : Finaliser manifest, icones, Service Worker hors ligne et documentation Pixel.
- [ ] Tache 18 : Executer les tests complets, les tests e2e et la revue finale.

### Point de controle : socle

- [ ] Tests du stockage/export/import verts.
- [ ] Construction de production reussie.
- [ ] Application initialisable sans serveur.

### Point de controle : parcours principal

- [ ] Creer un tracker configurable.
- [ ] Saisir une journee complete.
- [ ] Retrouver la saisie dans calendrier et syntheses.
- [ ] Exporter puis reimporter les donnees.

### Point de controle : livraison

- [ ] Fonctionnement hors ligne verifie.
- [ ] Notifications testees sur Chrome Android avec limites documentees.
- [ ] Accessibilite mobile verifiee a 320 px.
- [ ] Documentation d'installation approuvee.

## Risques et mitigations

| Risque | Impact | Mitigation |
|---|---|---|
| Notifications PWA limitees sur Android/Chrome | Moyen | Rappel visible obligatoire et documentation precise des limitations |
| Corruption ou import incompatible | Eleve | Validation stricte, versionnement JSON et confirmation avant ecriture |
| Perte de donnees sans sauvegarde | Eleve | Export facilement accessible et avertissement avant reinitialisation |
| UI trop complexe sur petit ecran | Moyen | Mobile-first, tests a 320 px et composants simples |
| Suppression historique ambiguë | Moyen | Confirmation explicite et decision documentee avant implementation |

## Questions ouvertes avant implementation

- Le premier lancement doit-il utiliser des palettes predéfinies pour les exemples ou seulement des statuts blancs a personnaliser ?
- La suppression doit-elle archiver les donnees historiques ou les supprimer definitivement ?
- La synthese doit-elle commencer par des comptages bruts, puis evoluer vers des taux et series mensuelles ?

Ces trois decisions influencent les taches 7, 6 et 14. Elles peuvent etre tranchees avant leur debut sans bloquer le socle.
