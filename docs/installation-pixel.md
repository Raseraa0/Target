# Installer la PWA sur Google Pixel

## Depuis une version publiée

1. Ouvre Chrome Android.
2. Ouvre l'adresse HTTPS de la PWA.
3. Attend que la page soit entièrement chargée.
4. Ouvre le menu Chrome avec les trois points.
5. Choisis **Installer l'application** ou **Ajouter à l'écran d'accueil**.
6. Confirme le nom et ouvre l'application depuis le lanceur.

Une PWA doit être servie en HTTPS ou depuis `localhost`. Elle ne peut pas être installée depuis une simple page ouverte avec `file://`.

La version publiée automatiquement depuis ce dépôt est disponible à l'adresse :

`https://raseraa0.github.io/Target/`

## Depuis ce dépôt

1. Installe Node.js 20 ou supérieur.
2. Dans PowerShell, depuis le dépôt :

   ```powershell
   npm ci
   npm run build
   npm run preview -- --host 0.0.0.0
   ```

3. Depuis le Pixel, ouvre l'adresse du PC suivie du port 4173, par exemple `http://ADRESSE_PC:4173`.
4. Pour une installation PWA fiable, utilise plutôt un hébergement HTTPS public.

Le réseau local HTTP peut afficher la PWA, mais Chrome peut imposer des restrictions supplémentaires à l'installation et aux notifications. HTTPS reste le choix recommandé.

## Premier lancement

Au premier lancement, les trackers **Course**, **Matin** et **Muscu** sont créés comme exemples éditables. Toutes les données restent dans IndexedDB sur le navigateur utilisé. Exporter régulièrement un fichier JSON depuis **Réglages** pour conserver une sauvegarde.
