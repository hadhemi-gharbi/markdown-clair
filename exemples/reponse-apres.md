La migration est terminée sur les 12 services : `dev` et `main` ont partout le même contenu. Rien n'est encore déployé.

## Exceptions

| Service  | Particularité                              |
| :------- | :----------------------------------------- |
| paiement | Branche `essai-carte` gardée, à ta demande |
| courrier | Fichier `local.yml` supprimé               |

## À faire au prochain déploiement

- **Base de données :** créer `db_stock` sur les environnements existants.
- **Cache :** vider celui de catalogue.

## Pour mémoire

- **recherche :** 4 tests échouaient déjà, sans lien avec la migration.
- **avis :** tes 3 fichiers non commités sont intacts.

Services migrés : accueil, catalogue, panier, paiement, livraison, stock, clients, courrier, recherche, avis, factures, statistiques.
