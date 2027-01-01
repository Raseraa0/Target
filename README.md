# Suivi quotidien 2027

Application PWA personnelle pour suivre plusieurs trackers configurables, leurs sous-catégories, leurs gommettes et un commentaire quotidien. Les données restent sur l'appareil dans IndexedDB : aucun compte, aucun serveur et aucun envoi de données.

## Fonctionnalités

- trackers, sous-catégories et palettes de statuts configurables ;
- saisie quotidienne avec commentaire ;
- calendrier, synthèse globale et vue par tracker ;
- détection des jours incomplets ;
- rappel visible à une heure choisie ;
- notification système lorsque Chrome/Android l'autorise ;
- export/import JSON ;
- fonctionnement hors ligne après installation.

## Développement

Prérequis : Node.js 20 ou supérieur et npm.

```powershell
npm ci
npm run dev -- --host 127.0.0.1
```

Ouvrir ensuite `http://127.0.0.1:5173`.

```powershell
npm run typecheck
npm run lint
npm test -- --run
npm run test:e2e
npm run build
npm run preview -- --host 127.0.0.1
```

Les tests Playwright nécessitent Chromium :

```powershell
npx.cmd playwright install chromium
```

## Installation sur Pixel

Voir [docs/installation-pixel.md](docs/installation-pixel.md).

Version publiée : `https://raseraa0.github.io/Target/`

## Notifications PWA

Les limitations Android/Chrome sont décrites dans [docs/notifications-pwa.md](docs/notifications-pwa.md).

## Sauvegarde

Utilise **Réglages → Exporter JSON** pour télécharger une copie. Pour restaurer, utilise **Importer JSON** puis confirme le remplacement des données locales.

## Structure

- `src/domain` : types métier et règles de calcul ;
- `src/data` : IndexedDB et dépôts ;
- `src/features` : configuration initiale ;
- `src/App.tsx` : écrans de l'application ;
- `tests` : tests unitaires et d'intégration ;
- `e2e` : tests navigateur ;
- `docs` : installation et limites.
