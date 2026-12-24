La migration est terminée sur les 9 dépôts. Je viens de le vérifier : partout, `dev` et `main` ont exactement le même contenu, et plus aucune demande de fusion n'est en attente.

| # | Dépôt | Node 24 | dev | main | Remarques |
|---|:---:|:---:|:---:|:---:|---|
| 1 | catalogue | ✅ | ✅ | ✅ | terminé |
| 2 | panier | ✅ | ✅ | ✅ | terminé |
| 3 | paiement | ✅ | ✅ | ✅ | terminé ; `feature/paiement-3x` gardée volontairement |
| 4 | livraison | ✅ | ✅ | ✅ | terminé |
| 5 | comptes | ✅ | ✅ | ✅ | terminé |
| 6 | recherche | ✅ | ✅ | ✅ | terminé |
| 7 | avis | ✅ | ✅ | ✅ | terminé |
| 8 | stock | ✅ | ✅ | ✅ | terminé |
| 9 | documentation | — | ✅ | ✅ | terminé ; `docker-compose.yml` local retiré |

La seule branche en plus est `feature/paiement-3x` sur paiement, que tu as choisi de garder.
**À faire au prochain déploiement** (rien n'est déployé pour l'instant) :
- créer la base `db_catalogue` sur les environnements existants ;
- régénérer les vieux `package-lock.json` (stock, avis).

**Hors migration, pour mémoire :**
- des tests échouent déjà sur `dev`, sans lien avec la migration : 12 sur recherche, 2 sur avis ;
- tes 3 fichiers non enregistrés dans livraison (`src/tarifs/`) sont intacts.
