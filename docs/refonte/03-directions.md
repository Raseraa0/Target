# Phase 3 - Directions artistiques

Date : 2027-01-02

## 1. Choix retenu

Direction choisie sur la page de comparaison : **Signaux du jour**.

Le prototype est temporaire : un sélecteur **Cahier / Signaux / Atelier** apparaît dans l'en-tête pour comparer les trois variantes sur le même écran principal. Le choix est enregistré localement dans `direction-prototype`.

## 2. Direction 1 - Cahier quotidien

Concept :

- une feuille calme inspirée d'un cahier personnel ;
- date et progression avec une typographie éditoriale ;
- statuts lisibles couleur + libellé ;
- traits d'encre et séparateurs au lieu de cartes empilées.

Palette claire :

- fond papier : `#F4F0E7`
- surface : `#FBF8EF`
- encre : `#20241F`
- accent : `#2F6953`
- alerte : `#D05D45`

Palette sombre :

- fond : `#171B18`
- surface : `#232A25`
- encre : `#F3F5F1`
- accent : `#79C5A6`
- alerte : `#E78A76`

Typographie :

- titre : Georgia, sans compromis sur la lisibilité ;
- corps : Segoe UI/system-ui ;
- hiérarchie forte mais peu de tailles.

Formes :

- angles droits ou très faibles ;
- lignes, tirets et bordures ;
- aucune ombre décorative.

Icônes :

- la famille SVG existante ;
- stroke unique ;
- statut porté par couleur, libellé et état coché.

Animations :

- transitions instantanées ou 120 ms ;
- aucun mouvement décoratif continu.

Signature :

- la date est traitée comme une page de cahier ; la progression vient sous forme de ligne d'encre.

## 3. Direction 2 - Signaux du jour

Concept :

- interface nocturne précise inspirée de signalétique ;
- état porté par une forme, une couleur et un libellé ;
- trackers séparés par un trait de couleur ;
- la saisie reste la zone dominante.

Palette claire :

- fond : `#F2F5F2`
- surface : `#FFFFFF`
- encre : `#151B22`
- accent : `#246D5B`
- état positif : `#65C2A5`
- état attention : `#F0B45B`

Palette sombre :

- fond : `#10151C`
- surface : `#18212B`
- surface secondaire : `#25313D`
- encre : `#F1F5F2`
- accent : `#65C2A5`
- alerte : `#FF8A76`

Typographie :

- Segoe UI/system-ui ;
- titres compacts ;
- chiffres tabulaires ;
- corps lisible à 16 px.

Formes :

- rectangles arrondis à faible rayon ;
- bordures fines ;
- pas d'ombre ;
- rails de couleur sur les trackers.

Icônes :

- SVG existant ;
- taille cohérente ;
- état sélectionné visible par coche + bordure + libellé.

Animations :

- 120 ms pour le changement d'état ;
- réduction automatique avec `prefers-reduced-motion`.

Signature :

- chaque statut est une « balise » : couleur, forme, libellé et coche.

## 4. Direction 3 - Atelier de suivi

Concept :

- outil mural très lisible ;
- trackers en bandes ;
- statuts sous forme d'étiquettes ;
- une seule zone d'action forte.

Palette claire :

- fond : `#F7F7F3`
- surface : `#FFFFFF`
- encre : `#202421`
- accent : `#C94C34`
- attention : `#E7B94D`

Palette sombre :

- fond : `#171917`
- surface : `#252825`
- encre : `#F6F7F3`
- accent : `#E06A51`
- attention : `#EBC56B`

Typographie :

- Segoe UI/system-ui ;
- titres compacts ;
- labels en petite capitale via `text-transform`.

Formes :

- angles droits ;
- bordure noire forte ;
- ombre rigide limitée au tracker actif.

Icônes :

- SVG maison ;
- pas d'emoji ;
- étiquettes textuelles visibles.

Animations :

- 120 ms ;
- aucune motion décorative.

Signature :

- chaque tracker ressemble à une bande d'étiquette, et les statuts sont des étiquettes cliquables.

## 5. Éléments communs aux trois directions

- cible Android minimale : 48 x 48 px ;
- couleur toujours accompagnée d'un libellé ;
- navigation principale conservée ;
- états chargement/vide/erreur/hors ligne prévus dans les phases suivantes ;
- aucun changement de logique métier ou de modèle de données ;
- aucune fonctionnalité Fxx supprimée.

## 6. Prototype

Le sélecteur temporaire est dans l'en-tête de l'application. Il permet de comparer :

- Cahier ;
- Signaux ;
- Atelier.

Le même écran `Aujourd'hui` est utilisé pour les trois variantes. Les autres écrans restent sur le système visuel actuel pendant la phase 3.

## 7. Décision

Direction retenue : **Signaux du jour**.

Cette direction est la plus cohérente avec un usage quotidien sur Android : elle garde une haute lisibilité, distingue l'état sans dépendre uniquement de la couleur et donne une identité spécifique sans transformer l'outil en tableau décoratif.
