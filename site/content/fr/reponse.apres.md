La migration est terminée sur les **9 dépôts** : `dev` et `main` ont partout le même contenu, et aucune demande de fusion n'est en attente. Rien n'est encore déployé.

## Exceptions

| Dépôt         | Particularité                                     |
| :------------ | :------------------------------------------------ |
| paiement      | Branche `feature/paiement-3x` gardée à ta demande |
| documentation | Pas de Node 24, `docker-compose.yml` local retiré |

## À faire au prochain déploiement

- **Base de données :** créer `db_catalogue` sur les environnements existants.
- **Paquets :** régénérer les vieux `package-lock.json` de stock et avis.

## Pour mémoire

- **Tests :** 12 échecs sur recherche et 2 sur avis, déjà présents avant la migration.
- **Livraison :** tes 3 fichiers non enregistrés dans `src/tarifs/` sont intacts.

Dépôts migrés : catalogue, panier, paiement, livraison, comptes, recherche, avis, stock et documentation.
