# Design System: Suivi quotidien

---
name: Suivi quotidien
description: Système visuel Android/PWA pour un suivi quotidien local, simple et lisible.
colors:
  canvas: "#10151c"
  surface: "#18212b"
  surface-muted: "#25313d"
  surface-raised: "#202c37"
  border: "#405260"
  text-primary: "#f1f5f2"
  text-secondary: "#bac6c1"
  primary: "#65c2a5"
  primary-container: "#23483f"
  on-primary: "#10151c"
  attention: "#f0b45b"
  danger: "#ff8a76"
  focus: "#86a9ff"
typography:
  display:
    fontFamily: "Segoe UI, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Segoe UI, system-ui, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Segoe UI, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 750
    lineHeight: 1.15
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
rounded:
  sm: "8px"
  md: "12px"
  lg: "20px"
  pill: "999px"
components:
  status-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "7px 4px"
  status-chip-selected:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "7px 4px"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
---

# Design System: Suivi quotidien

## Overview

**Creative North Star: "Signaux du jour"**

Le système est une interface Android/PWA nocturne, précise et calme. Chaque information utile est portée par une hiérarchie claire, une forme lisible et un libellé. La couleur sert un rôle, elle ne porte jamais seule l'état.

Le système évite les cartes empilées, les ombres décoratives et les motifs génériques. Les surfaces sont séparées par des bordures et des niveaux tonaux, tandis que les rails de couleur identifient les trackers.

**Key Characteristics:**
- Saisie quotidienne visible avant tout.
- Couleur toujours accompagnée de texte et d'un état.
- Navigation fixe Android dans la zone basse.
- Fond sombre de première classe, avec variante claire préservée.
- Composants avec cibles tactiles d'au moins 48 px.

## Colors

La palette utilise un fond de travail sombre avec une couleur primaire verte émeraude. Le mode clair est une variante complète, pas une simple inversion.

### Primary
- **Primary** (`#65C2A5` en sombre, `#246D5B` en clair) : actions principales, sélection active et confirmation.
- **Primary Container** (`#23483F` en sombre, `#DCECE5` en clair) : surfaces d'état sélectionné.
- **On Primary** (`#10151C` en sombre, `#FFFFFF` en clair) : texte sur la couleur primaire.

### Neutral
- **Canvas** : fond global.
- **Surface** : contenu principal.
- **Surface Muted** : zones secondaires.
- **Surface Raised** : groupes élevés par ton, sans ombre.
- **Border** : séparation visible.
- **Text Primary / Text Secondary** : hiérarchie normale.

### State
- **Attention** (`#F0B45B`) : état à compléter.
- **Danger** (`#FF8A76` sombre / `#B33D35` clair) : suppression ou erreur.
- **Focus** (`#86A9FF` sombre / `#245BDB` clair) : focus clavier.

**The State Has a Name Rule.** Aucun état important ne doit être représenté uniquement par une couleur.

## Typography

Le système utilise la police système Android afin de respecter la taille de police configurée par l'utilisateur.

### Hierarchy
- **Display** : 36 px, poids 750, hauteur 1.1, tracking -0.035em.
- **Headline** : 25 px, poids 750, hauteur 1.15, tracking -0.035em.
- **Title** : 20 px, poids 750, hauteur 1.2.
- **Body** : 16 px, poids 400, hauteur 1.5.
- **Label** : 12 px, poids 750, hauteur 1.15.

## Layout

- Conteneur principal : 704 px maximum.
- Gouttière mobile : 8 px à 16 px.
- Grille de statuts : une ligne flexible avec quatre options sur l'écran courant.
- Navigation principale fixe en bas, avec quatre destinations.
- Contenu au-dessus de la barre de navigation grâce à l'inset inférieur.
- Largeurs testées : 320 px, 375 px, Pixel 11 et fenêtres larges.

**The Thumb Zone Rule.** Les actions fréquentes restent dans la moitié basse de l'écran.

## Elevation & Depth

Le système privilégie les niveaux tonaux aux ombres. Les surfaces sont séparées par une couleur de bordure et une différence de teinte.

- Pas d'ombre sur les conteneurs principaux.
- Une ombre peut confirmer un état pressé de manière très légère.
- Aucun halo coloré décoratif.

## Shapes

- Rayon petit : 8 px pour les contrôles.
- Rayon moyen : 12 px pour les cartes et sections.
- Rayon large : 20 px pour les surfaces principales.
- Pilule : réservée aux indicateurs et contrôles circulaires.
- Bordures fines de 1 px ; aucun rayon logique ne remplace une séparation claire.

**The Shape Has a Job Rule.** Un rayon ne doit pas être utilisé seulement pour rendre une surface plus douce.

## Components

### Button

Bouton natif avec cible minimale de 48 px, états hover, focus-visible, pressed et disabled.

- Primaire : fond Primary, texte On Primary.
- Secondaire : surface, bordure Border.
- Danger : texte/contour Danger.

### StatusChip

Composant de saisie central. Chaque statut expose couleur, libellé et état `aria-pressed`.

- Repos : surface, bordure neutre.
- Sélectionné : bordure du statut, fond teinté et coche.
- Focus : anneau Focus.
- Touch : cible minimale 48 px.

### Navigation

Navigation fixe à quatre destinations, avec libellé visible, icône SVG et état actif.

### Input

Champ natif avec fond Surface, bordure Border, label visible et focus Focus. Les erreurs doivent apparaître près du champ.

## Do's and Don'ts

### Do:
- **Do** afficher la couleur avec un libellé et un état.
- **Do** conserver 48 px pour chaque cible interactive.
- **Do** utiliser les rôles sémantiques `canvas`, `surface`, `text`, `primary`, `danger`.
- **Do** tester les écrans en mode sombre et avec une police agrandie.
- **Do** utiliser les composants `StatusChip` et `AppButton`.

### Don't:
- **Don't** utiliser une couleur seule pour indiquer un état.
- **Don't** ajouter des ombres décoratives ou des dégradés violets.
- **Don't** utiliser des emojis comme icônes.
- **Don't** durcir les tailles de texte dans les écrans.
- **Don't** modifier les données ou la logique métier pour appliquer le design.
