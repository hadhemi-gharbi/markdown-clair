La migration est terminée sur les 12 services, j'ai vérifié : partout `dev` et `main` ont le même contenu.
| # | Service | Code | Config | dev | main | Remarques |
|---|---|:-:|:-:|:-:|:-:|---|
| 1 | accueil | ✅ | ✅ | ✅ | ✅ | terminé |
| 2 | catalogue | ✅ | ✅ | ✅ | ✅ | terminé |
| 3 | panier | ✅ | ✅ | ✅ | ✅ | terminé |
| 4 | paiement | ✅ | ✅ | ✅ | ✅ | terminé ; branche `essai-carte` gardée volontairement |
| 5 | livraison | ✅ | ✅ | ✅ | ✅ | terminé |
| 6 | stock | ✅ | ✅ | ✅ | ✅ | terminé |
| 7 | clients | ✅ | ✅ | ✅ | ✅ | terminé |
| 8 | courrier | ✅ | ✅ | ✅ | ✅ | terminé ; `local.yml` supprimé |
| 9 | recherche | ✅ | ✅ | ✅ | ✅ | terminé |
| 10 | avis | ✅ | ✅ | ✅ | ✅ | terminé |
| 11 | factures | ✅ | ✅ | ✅ | ✅ | terminé |
| 12 | statistiques | ✅ | ✅ | ✅ | ✅ | terminé |

La seule branche en plus est `essai-carte` sur paiement, que tu as choisi de garder.
**À faire au prochain déploiement** (rien n'est déployé pour l'instant) :
- créer la base `db_stock` sur les environnements existants ;
- vider le cache de catalogue.

**Hors migration, pour mémoire :**
- 4 tests échouaient déjà sur recherche, sans lien avec la migration ;
- tes 3 fichiers non commités dans avis sont intacts.
