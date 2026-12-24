La migration est terminée sur les **9 dépôts**. Rien n'est déployé pour l'instant.

## État des dépôts

Partout, `dev` et `main` ont le même contenu, et aucune demande de fusion n'est en attente. Sept dépôts n'ont rien à signaler : catalogue, panier, livraison, comptes, recherche, avis et stock.

| Dépôt         | À savoir                                             |
| :------------ | :--------------------------------------------------- |
| paiement      | Branche `feature/paiement-3x` gardée, à ta demande   |
| documentation | Pas de Node 24, `docker-compose.yml` local retiré    |

## À faire au prochain déploiement

1. Créer la base `db_catalogue` sur les environnements existants.
2. Régénérer les vieux `package-lock.json` de stock et avis.

## Hors migration

- **Tests :** 12 échecs sur recherche et 2 sur avis, déjà présents sur `dev`.
- **Livraison :** tes 3 fichiers non enregistrés dans `src/tarifs/` sont intacts.
