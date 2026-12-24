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

## Environnements

| Environnement | Adresse                      | Base                    | Déploiement              |
| :------------ | :--------------------------- | :---------------------- | :----------------------- |
| Local         | <http://localhost:3000>      | Test                    | À la main                |
| Préprod       | <https://preprod.exemple.fr> | Copie de la base réelle | À chaque push sur `dev`  |
| Prod          | <https://www.exemple.fr>     | Réelle                  | À chaque push sur `main` |

## Temps de réponse mesurés

| Page      | Local (ms) |  Prod (ms) |
| :-------- | ---------: | ---------: |
| Accueil   |        120 |        340 |
| Recherche |         95 |       1210 |
| Export    |        800 | non mesuré |

Plus d'infos dans la [documentation du projet](https://www.exemple.fr/docs).
