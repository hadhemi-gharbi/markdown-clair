# Installation du projet
### Prérequis:
il faut Node 22, pnpm 10 et Docker. Node sert à lancer l'app, pnpm installe les paquets et Docker lance la base.
Attention ne pas utiliser npm sinon le fichier de verrouillage est cassé!!
### Etapes
1) cloner le dépôt
2) installer les paquets
```
pnpm install
```
3) lancer la base puis l'app
```
docker compose up -d
pnpm dev
```
### Les environnements
Le local est sur http://localhost:3000, base de test, déployé à la main. La préprod est sur https://preprod.exemple.fr, copie de la base réelle, déployée à chaque push sur dev. La prod est sur https://www.exemple.fr, base réelle, déployée à chaque push sur main.
### Temps de réponse mesurés
accueil 120 ms en local, 340 ms en prod. recherche 95 ms en local, 1210 ms en prod. export: 800 ms en local, pas encore mesuré en prod
Plus d'infos ici : https://www.exemple.fr/docs
