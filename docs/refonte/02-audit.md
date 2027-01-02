# Phase 2 - Audit UX/UI

Date d'audit : 2027-01-02

## 1. Périmètre et méthode

Cet audit porte sur les cinq surfaces réellement présentes dans `src/App.tsx` :

- Aujourd'hui ;
- Calendrier ;
- Synthèse ;
- Configuration ;
- Réglages.

Sources principales :

- [`src/App.tsx`](../../src/App.tsx) : écrans, état local, interactions et navigation ;
- [`src/styles.css`](../../src/styles.css) : hiérarchie visuelle, thèmes, responsive et tailles ;
- [`src/components/Icon.tsx`](../../src/components/Icon.tsx) : vocabulaire graphique ;
- [`SPEC.md`](../../SPEC.md) : comportements attendus ;
- [`docs/refonte/01-inventaire.md`](01-inventaire.md) : inventaire des écrans et fonctionnalités.

Le rendu a été vérifié à 320 x 800 px dans Chromium avec l'application lancée localement. Cette vérification confirme la structure réellement rendue, les débordements de page et les cibles tactiles mesurées.

Les fichiers `docs/refonte/captures/*.url` sont des raccourcis Internet vers des pièces jointes Discord, pas des images locales. Leur contenu n'a donc pas pu être contrôlé. Cette limite est distincte du constat issu du code et du rendu actuel.

Échelle utilisée :

- 9–10 : excellent, prêt à conserver ;
- 7–8 : solide, quelques corrections ciblées ;
- 5–6 : utilisable mais incomplet ou incohérent ;
- 3–4 : difficile à utiliser ou à maintenir ;
- 0–2 : bloque l'utilisation.

## 2. Première impression

L'application communique une **utilité simple et personnelle**, mais pas encore une identité propre. Le premier regard va vers le titre, puis vers les grands blocs colorés des trackers et enfin vers la barre de navigation.

Premier trois éléments visibles :

1. le titre « Suivi quotidien » ;
2. les cartes des trackers ;
3. la barre de navigation fixe.

Le premier élément n'est pas l'action principale : renseigner les statuts du jour est secondaire visuellement face au titre et aux blocs. L'ensemble ressemble à un tableau de bord générique, avec des cartes, des surfaces arrondies et des ombres peu justifiées.

Verdict de spécificité : **peu différenciant**. Les choix de formes, d'espacement, de couleur et d'icônes pourraient convenir à n'importe quel outil personnel.

## 3. Score par écran

| Écran | Hiérarchie | Lisibilité | Cohérence | Navigation | Accessibilité | Ergonomie au pouce | Moyenne |
|---|---:|---:|---:|---:|---:|---:|---:|
| Aujourd'hui | 6 | 7 | 6 | 7 | 4 | 5 | **5.8/10** |
| Calendrier | 7 | 7 | 6 | 7 | 5 | 6 | **6.3/10** |
| Synthèse | 6 | 7 | 6 | 7 | 5 | 5 | **6.0/10** |
| Configuration | 4 | 5 | 5 | 5 | 3 | 4 | **4.3/10** |
| Réglages | 7 | 7 | 6 | 7 | 5 | 6 | **6.3/10** |

Le score moyen global est **5.7/10**. Aucun écran n'est « prêt » à être conservé tel quel.

## 4. Audit détaillé

### 4.1 Aujourd'hui

Sources : [`src/App.tsx:440`](../../src/App.tsx) et [`src/styles.css:230`](../../src/styles.css).

Points forts :

- la date est visible ;
- les trackers sont séparés ;
- les quatre statuts restent visibles sans menu ;
- la saisie peut être désélectionnée en tapant le statut sélectionné.

Problèmes :

| Gravité | Problème | Correction attendue |
|---|---|---|
| P1 | Les libellés des statuts ne sont pas visibles sur les boutons : ils ne sont accessibles que par survol/titre ou dans l'aide. La couleur seule est donc insuffisante. | Afficher le libellé sous chaque statut ou fournir une sélection compacte mais lisible avec couleur + texte + état. |
| P1 | Les contrôles précédent/suivant sont mesurés à 41 x 43 px à 320 px, sous la cible Android recommandée de 48 x 48 dp. | Porter tous les contrôles interactifs à au moins 48 x 48 px, sans chevauchement. |
| P1 | Aucun état de chargement n'est visible. Au démarrage, l'écran peut sembler vide jusqu'au chargement IndexedDB. | Afficher un squelette de trackers et un état « Chargement des données locales ». |
| P1 | Aucun état vide explicite n'existe si aucun tracker actif n'est disponible. | Afficher une surface vide avec l'action « Créer un tracker ». |
| P1 | Aucun état d'erreur n'existe si IndexedDB échoue. | Afficher un message localisé avec une action Réessayer, tout en préservant les données déjà présentes. |
| P2 | Les cartes sont très colorées et les trackers utilisent plusieurs niveaux de surface, de bordure et de couleur de fond. | Utiliser des surfaces neutres et réserver la couleur au signal d'identité du tracker et au statut. |
| P2 | Le commentaire est placé après tous les trackers, donc hors de la zone initiale de lecture sur un Pixel. | Garder l'action principale au-dessus, puis proposer le commentaire dans une feuille ou sous une section clairement secondaire. |
| P2 | L'état du jour « Sans saisie » est secondaire par rapport aux trackers. | Rendre le statut global visible près de la date avec un résumé simple : nombre de sous-catégories renseignées / total. |

### 4.2 Calendrier

Sources : [`src/App.tsx:640`](../../src/App.tsx) et [`src/styles.css:540`](../../src/styles.css).

Points forts :

- le changement mois/semaine est clair ;
- la grille tient à 320 px sans défilement horizontal ;
- les couleurs moyennes des trackers donnent une reconnaissance rapide.

Problèmes :

| Gravité | Problème | Correction attendue |
|---|---|---|
| P1 | Les pastilles moyennes ne montrent que des couleurs. Le libellé accessible existe dans l'ARIA, mais l'utilisateur voit un rendu sans légende stable pour chaque tracker. | Ajouter une légende textuelle ou une ligne de synthèse par tracker, tout en gardant une pastille discrète. |
| P1 | Les boutons du calendrier n'ont pas de texte visible d'état pour complet/incomplet/sans saisie ; seul un point peut indiquer une saisie. | Utiliser une icône ou un motif plus lisible avec un libellé visible ou un état textuel lors de l'ouverture du jour. |
| P2 | Mois/semaine sont des segments de contrôle, mais leur changement ne donne pas un état de chargement ni une continuation évidente de date. | Conserver le contexte de date et ajouter une transition courte, jamais bloquante. |
| P2 | Les numéros des jours hors mois sont gris mais restent actifs sans distinction suffisamment forte. | Réduire leur emphase ou les désactiver selon la période choisie. |
| P2 | L'état actuel utilise des couleurs moyennes calculées, ce qui peut fusionner plusieurs statuts en une couleur ambiguë. | Réserver les couleurs moyennes à une vue secondaire et donner l'état global du jour séparément. |

### 4.3 Synthèse

Sources : [`src/App.tsx:783`](../../src/App.tsx).

Points forts :

- les chiffres sont grands ;
- le choix du tracker est explicite ;
- les statuts sont listés avec leurs comptages.

Problèmes :

| Gravité | Problème | Correction attendue |
|---|---|---|
| P1 | La synthèse ne montre que les jours complets/incomplets saisis du mois courant, sans statut sans saisie, sans période sélectionnable et sans indication claire de ce qui est compté. | Exposer une période accessible, une légende des états et des comptes cohérents avec le calendrier. |
| P1 | Les comptages par tracker peuvent être trompeurs : ils comptent les statuts sur tous les jours du mois courant, mais n'indiquent pas l'absence de donnée ni les sous-catégories actives. | Ajouter une règle visible : « comptage des saisies enregistrées pour la période » et distinguer absence de saisie. |
| P2 | Les données du mois utilisent la date réelle du système, pas la date choisie dans Aujourd'hui ou Calendrier. | Relier la période aux contrôles de calendrier ou la rendre autonome mais clairement nommée. |
| P2 | Le sélecteur natif est suivi d'une liste verticale de toutes les sous-catégories sans hiérarchie visuelle. | Grouper les sous-catégories par tracker et proposer une vue compacte de progression. |
| P2 | Aucun état vide n'explique quoi faire lorsqu'un tracker n'a aucune saisie. | Afficher « Aucun statut enregistré pour cette période » avec une action vers Aujourd'hui. |

### 4.4 Configuration

Sources : [`src/App.tsx:875`](../../src/App.tsx) et [`src/styles.css:775`](../../src/styles.css).

Points forts :

- les trackers sont accessibles dans une liste horizontale/pliable ;
- la structure tracker → sous-catégorie → statut est présente ;
- les suppressions demandent une confirmation native.

Problèmes :

| Gravité | Problème | Correction attendue |
|---|---|---|
| P0 | L'écran est le parcours principal de personnalisation, mais il devient un formulaire très long et opaque à 320 px : les trackers, sous-catégories et statuts sont imbriqués dans une seule surface avec plusieurs actions identiques. | Remplacer par une navigation à trois niveaux : liste des trackers, détail du tracker, éditeur de sous-catégorie/statuts. |
| P1 | Les champs se sauvegardent à chaque frappe via `onChange` et rechargent toutes les données. Une saisie peut être incomplète ou perdre le focus dans certains navigateurs. | Utiliser un formulaire explicite avec brouillon local, validation, Annuler et Enregistrer. |
| P1 | Toute suppression utilise `window.confirm()`, sans retour visuel cohérent et sans annulation locale dans l'interface. | Utiliser une feuille de confirmation cohérente avec nom de l'objet et conséquences. |
| P1 | La suppression d'un statut est annoncée dans une confirmation, mais aucune confirmation/retour pour créer ou modifier n'est visible. | Ajouter un feedback immédiat pour chaque mutation réussie ou échouée. |
| P1 | Aucun état vide n'est proposé pour un tracker sans sous-catégorie ni pour une sous-catégorie sans statut. | Afficher une action directe pour ajouter le prochain élément. |
| P2 | Les champs sont souvent petits, les actions « Supprimer » répètent le texte et prennent beaucoup d'espace. | Utiliser une liste compacte, une action secondaire « Modifier », et une zone destructive dans une feuille. |
| P2 | Les couleurs des trackers sont choisies avec des `<input type="color">` natifs peu explicites. | Conserver le sélecteur natif mais ajouter le nom hex/rôle, une palette prédéfinie et un aperçu accessible. |

### 4.5 Réglages

Sources : [`src/App.tsx:1120`](../../src/App.tsx) et [`src/styles.css:1034`](../../src/styles.css).

Points forts :

- les réglages sont séparés de la configuration ;
- le mode sombre est clair ;
- les limites des notifications sont expliquées ;
- export/import sont regroupés.

Problèmes :

| Gravité | Problème | Correction attendue |
|---|---|---|
| P1 | L'heure est affichée « 08:00 PM » dans le navigateur malgré une application française. Cela provient du contrôle natif `time` et du contexte de locale. | Utiliser un contrôle Android natif ou un sélecteur français 24 h avec affichage cohérent. |
| P1 | Le bouton Enregistrer ne confirme pas explicitement que l'heure a été persistée. | Afficher une confirmation « Rappel enregistré à 20 h 00 » et conserver une valeur valide. |
| P1 | Import JSON invalide : aucune gestion utilisateur de l'erreur. | Valider le fichier, expliquer l'erreur près du bouton, conserver les données actuelles et proposer Réessayer. |
| P2 | Mode sombre, rappels et données locales sont regroupés sans sous-titres de niveau supérieur ni hiérarchie de risque. | Donner une structure claire : Apparence, Rappels, Sauvegarde. |
| P2 | Export/import sont des commandes de texte sans indication de format ou d'effet. | Ajouter une microcopie : JSON, données locales, remplacement confirmé. |

## 5. Audit de la navigation globale

La navigation fixe à quatre onglets est familière sur Android et tient à 320 px. Elle respecte une limite raisonnable : quatre destinations.

Problèmes :

- **Au moins 48 x 48 px** : les boutons de navigation ont une zone suffisamment haute dans le rendu, mais certains contrôles secondaires sont sous 48 px.
- **Nommage** : « Réglages » sert à la fois d'onglet principal et de sous-écran « Réglages »/« Configuration ».
- **Retour** : aucune URL ni historique navigateur n'est utilisé. Le retour Android ne permet pas de revenir à l'écran précédent de l'application.
- **État** : l'onglet actif est marqué par couleur/fond, mais pas toujours avec un contraste suffisamment distinct en mode sombre.
- **Architecture** : configuration et préférences sont deux modes sous le même onglet, ce qui cache la distinction entre personnalisation et réglages.

## 6. États des écrans

| Surface | Chargement | Vide | Erreur | Hors ligne | Succès |
|---|---|---|---|---|---|
| Aujourd'hui | Absent | Absent | Absent | Implicite | Visuel mais sans confirmation |
| Calendrier | Absent | Absent | Absent | Implicite | Grille visible |
| Synthèse | Absent | Absent | Absent | Implicite | Comptages visibles |
| Configuration | Absent | Absent | Absent | Implicite | Mutation silencieuse |
| Réglages | Absent | N/A | Import non traité | Implicite | Pas toujours confirmé |

Constat global : aucun écran n'a un système complet de chargement, vide, erreur, hors ligne et succès. Cette lacune est **P1** dans tous les écrans dépendants d'IndexedDB.

## 7. Accessibilité

Constats vérifiés dans le code/rendu :

- Les labels visibles ne sont pas systématiquement associés aux champs.
- Certains boutons sont uniquement iconographiques et utilisent `aria-label`, ce qui est acceptable si le nom est clair.
- Les statuts sont visibles comme des carrés colorés sans libellé visible adjacent.
- Les couleurs peuvent porter l'identité du tracker, mais l'état reste parfois porté uniquement par la couleur.
- Les cibles du contrôle de date sont sous 48 px.
- Le focus clavier utilise un contour visible dans [`src/styles.css`](../../src/styles.css), ce qui est positif.
- `prefers-reduced-motion` est présent.
- Le texte système peut être agrandi, mais certains contrôles utilisent des hauteurs fixes et des longueurs tronquées.
- Une partie du formulaire de configuration utilise des champs de 320 px dont le contenu doit passer à deux lignes/colonnes.
- Le mode sombre existe, mais il utilise des couleurs ad hoc dans plusieurs composants, pas des rôles sémantiques complets.

## 8. Ergonomie au pouce

À 320 px :

- la navigation principale est dans la zone basse ;
- les actions de saisie sont visibles dans la colonne centrale ;
- les boutons précédent/suivant restent petits ;
- la configuration place plusieurs actions secondaires dans une longue liste ;
- le formulaire de nouveau tracker nécessite de remonter pour atteindre certaines actions ;
- les confirmations natives sortent du contexte de la PWA.

Le parcours quotidien est plausible en une main, mais la personnalisation ne l'est pas.

## 9. Grille des problèmes par gravité

### P0

- Configuration imbriquée et trop longue pour personnaliser facilement sur Pixel.

### P1

- Statuts sans libellés visibles.
- Cibles tactiles secondaires sous 48 px.
- Chargement, vide, erreur et hors ligne absents.
- Configuration sauvegardée à chaque frappe.
- Import JSON sans retour utilisateur.
- Synthèse et calendrier avec statuts trop dépendants de la couleur.
- Retour Android/non-URL absent.

### P2

- Cartes et arrondis excessifs.
- Couleurs moyennes ambiguës.
- Forme graphique interchangeable.
- Champs et actions trop nombreux dans la configuration.
- Temps/locale du rappel incohérents.
- Feedback de succès absent ou silencieux.

### P3

- Ombres faibles mais omniprésentes.
- Vocabulaire « Réglages » répété.
- Microcopie générique.

## 10. Nouvelle architecture de l'information proposée

Cette architecture conserve toutes les capacités F01–F39, mais les rend plus faciles à atteindre.

### Navigation principale

1. **Aujourd'hui** : saisie quotidienne.
2. **Calendrier** : état des jours et accès à une date.
3. **Synthèse** : vue globale et vue par tracker.
4. **Trackers** : personnalisation de la configuration.
5. **Réglages** : apparence, rappels, données locales.

Cela sépare clairement personnalisation et préférences, au lieu d'avoir « Réglages » comme conteneur des deux.

### Aujourd'hui

Ordre proposé :

1. date et état global ;
2. progression « x/y sous-catégories renseignées » ;
3. tracker actif ;
4. sous-catégories avec statut couleur + libellé ;
5. commentaire dans une section secondaire ;
6. rappel visible seulement si nécessaire.

### Calendrier

Ordre proposé :

1. période avec contrôles de navigation ;
2. segment mois/semaine ;
3. grille ;
4. légende texte ;
5. détail du jour sélectionné.

### Synthèse

Ordre proposé :

1. période ;
2. cartes globales avec comptes ;
3. vue par tracker ;
4. détail par sous-catégorie ;
5. lien vers la saisie du jour.

### Trackers

Navigation à trois niveaux :

1. liste des trackers ;
2. détail du tracker ;
3. éditeur de sous-catégorie/statuts.

Chaque niveau doit avoir une action principale claire : créer, modifier ou ajouter.

### Réglages

Sections proposées :

1. Apparence ;
2. Rappels ;
3. Sauvegarde locale ;
4. À propos/limitations PWA.

## 11. Parcours principaux à conserver

- Aujourd'hui → choisir une date → renseigner les statuts → commentaire.
- Calendrier → ouvrir une date → modifier une saisie.
- Synthèse → choisir une période/tracker → voir les comptages.
- Trackers → créer tracker → sous-catégories → statuts.
- Réglages → rappel/export/import.

Aucune fonctionnalité Fxx ne doit être supprimée. Cette refonte doit changer la présentation et la hiérarchie, pas la logique métier ni le modèle de données.

## 12. Verdict

**Verdict : Needs changes.**

La base fonctionnelle est cohérente, mais l'interface ne traduit pas encore la tâche principale avec suffisamment de clarté. Les plus grands risques sont :

1. la dépendance aux couleurs ;
2. l'écran de configuration trop complexe ;
3. l'absence d'états de chargement, vide, erreur et hors ligne ;
4. les cibles tactiles secondaires trop petites ;
5. l'absence d'un vrai retour Android/historique.

La phase 3 ne doit pas commencer avant validation de cet audit et choix d'une direction artistique.
