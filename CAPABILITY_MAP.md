# Carte des capacités

| ID stable | Responsabilité | Dépendances |
|---|---|---|
| `stockage-export` | Stockage local, validation des données, import/export JSON | — |
| `configuration` | Trackers, sous-catégories et palettes de statuts configurables | `stockage-export` |
| `saisie-quotidienne` | Gommettes et commentaire pour une journée | `stockage-export`, `configuration` |
| `consultation` | Calendrier, synthèses globale et par tracker | `stockage-export`, `configuration`, `saisie-quotidienne` |
| `rappels` | Détection des jours incomplets et rappel configurable | `stockage-export`, `configuration`, `saisie-quotidienne` |
| `installation-pwa` | Installation Android, fonctionnement hors ligne et documentation | `stockage-export` |

Ordre de construction : `stockage-export` → `configuration` → `saisie-quotidienne` → `consultation` → `rappels` → `installation-pwa`.
