# Installation du projet

## Prérequis

| Outil  | Version | Rôle                  |
| :----- | ------: | :-------------------- |
| Node   |      22 | Lancer l'app          |
| pnpm   |      10 | Installer les paquets |
| Docker |       — | Lancer la base        |

> **Attention :** ne pas utiliser `npm`, sinon le fichier de verrouillage est cassé.

## Étapes

1. Cloner le dépôt.
2. Installer les paquets :

   ```bash
   pnpm install
   ```

3. Lancer la base, puis l'app :

   ```bash
   docker compose up -d
   pnpm dev
   ```

## Temps de réponse mesurés

| Page      | Local (ms) | Prod (ms)  |
| :-------- | ---------: | ---------: |
| Accueil   |        120 |        340 |
| Recherche |         95 |       1210 |
| Export    |        800 | non mesuré |

Plus d'infos dans la [documentation du projet](https://www.exemple.fr/docs).
