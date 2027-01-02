# Product

<!-- impeccable:product-schema 1 -->

## Platform

android

## Stack

PWA installable sur Android via React, TypeScript, Vite et `vite-plugin-pwa`. Les données restent locales dans IndexedDB via Dexie.

## Users

Utilisateur principal unique : une personne qui souhaite suivre personnellement plusieurs habitudes ou activités au cours de chaque journée sur un Google Pixel 11.

## Product Purpose

Permettre de personnaliser des trackers, de renseigner le statut quotidien de leurs sous-catégories, d'ajouter un commentaire et de consulter les historiques sous forme de calendrier et de synthèses.

## Positioning

Un suivi quotidien personnel sans injonction à accomplir des tâches, construit autour de statuts personnalisables et d'une saisie simple des jours passés, présents ou futurs.

## Operating Context

Usage principalement mobile, en séance courte, souvent d'une main, avec reprise possible après interruption. Le produit fonctionne comme PWA installable et conserve les données sur l'appareil.

## Capabilities and Constraints

- Plusieurs trackers configurables, avec sous-catégories et palettes de statuts.
- Une gommette maximum par sous-catégorie et par jour.
- Commentaire quotidien limité à 4000 caractères.
- Calendrier mensuel/hebdomadaire et synthèse globale/par tracker.
- Rappel visible à une heure configurable ; notification système soumise aux autorisations Chrome/Android.
- Export/import JSON local.
- Fonctionnement hors ligne après installation.
- Aucun compte, serveur, paiement ni collecte de données.
- Aucun changement de logique métier ou de modèle de données pendant la refonte visuelle.

## Brand Commitments

- Ton français, simple, non culpabilisant.
- Ambiance souhaitée : simple, facile d'utilisation, belle.
- Aucune fonctionnalité ne doit disparaître sans accord explicite.

## Evidence on Hand

- Code applicatif dans `src/`.
- Spécification produit dans `SPEC.md`.
- Inventaire de phase 1 dans `docs/refonte/01-inventaire.md`.
- Audit de phase 2 dans `docs/refonte/02-audit.md`.
- Captures et inspirations fournies sous forme de fichiers `.url` vers des pièces jointes externes ; les images locales ne sont pas disponibles.

## Product Principles

- La saisie quotidienne est l'action principale.
- Une couleur n'est jamais la seule indication d'état.
- Les contrôles fréquents restent accessibles au pouce.
- Les données locales survivent aux interruptions et aux navigations.
- Le rappel observe sans culpabiliser.

## Accessibility & Inclusion

- Android/PWA mobile.
- Cibles tactiles d'au moins 48 x 48 px.
- Contraste AA, texte adaptable, mode sombre et réduction des animations.
