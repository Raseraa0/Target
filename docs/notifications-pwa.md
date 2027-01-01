# Rappels et notifications PWA

## Comportement prévu

Dans **Réglages**, une heure quotidienne peut être enregistrée. Quand l'application est ouverte au moment prévu :

- un rappel visible indique qu'il reste des éléments à compléter ;
- une notification système est proposée si l'autorisation Chrome/Android est accordée ;
- aucun rappel n'est envoyé si tous les éléments actifs du jour sont renseignés.

Les rappels ne donnent aucune instruction de tâche et ne contiennent aucun reproche.

## Limites Android/Chrome

Une PWA installée ne garantit pas qu'une notification sera exécutée à l'heure exacte lorsque Chrome est fermé, que l'appareil est en veille, ou que les restrictions de batterie sont fortes. Les fabricants et les versions de Chrome peuvent suspendre les tâches en arrière-plan.

L'application doit donc être considérée comme ayant :

- un rappel visible fiable à la prochaine ouverture ;
- une notification système dépendante du navigateur, des autorisations, de l'état de veille et des paramètres batterie.

Si Chrome refuse les notifications, il faut les autoriser dans les paramètres du site puis réessayer. Le rappel dans l'application reste toujours disponible.
