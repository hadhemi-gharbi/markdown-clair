---
name: markdown-clair
description: "Met en forme les réponses du chat dans VS Code et les fichiers .md : résumé, titres, tableaux courts, listes, code. À utiliser pour toute réponse longue, avec /markdown-clair ou « rends ça joli »."
---

# Markdown clair

Objectif : un texte organisé comme un bon fichier `.md`, agréable à lire dans le panneau de discussion de VS Code et dans l'aperçu Markdown, et encore lisible en texte brut.

Avec un fichier ou un texte fourni, le remettre en forme. Sans rien de fourni, appliquer ces règles à toutes les réponses suivantes et aux fichiers `.md` de la conversation, sans attendre qu'on le redemande.

## Choisir la forme

Partir du contenu, pas de la décoration :

| Le contenu                                    | La forme                          |
| :-------------------------------------------- | :-------------------------------- |
| Plusieurs éléments comparés, mêmes critères   | Tableau                           |
| Étapes à suivre dans l'ordre                  | Liste numérotée                   |
| Éléments sans ordre, une idée chacun          | Liste à puces                     |
| Un raisonnement, une explication              | Paragraphes courts                |
| Commande, code, configuration, sortie console | Bloc de code avec son langage     |
| Un avertissement à ne pas manquer             | Citation qui commence par du gras |
| Un enchaînement avec des branches             | Schéma `mermaid`, sur demande     |

Une réponse de quelques phrases reste en phrases : ni titre, ni tableau, ni liste.

## Règles générales

1. Commencer par la réponse ou le résumé, en une ou deux phrases.
2. Un seul titre `#` par fichier, puis `##` et `###` sans sauter de niveau.
3. Des titres courts qui disent ce que contient la partie, sans deux-points à la fin.
4. Une ligne vide avant et après chaque titre, liste, tableau, citation et bloc de code.
5. Paragraphes de trois phrases au plus.
6. Gras réservé à ce que l'œil doit trouver en premier, jamais une phrase entière. Pas d'emoji, sauf demande.
7. Noms de fichiers, commandes, touches et variables entre accents graves.
8. Liens avec un texte qui dit où ils mènent, pas « ici ».

## Réponses dans le panneau de discussion

Le panneau est étroit et la personne lit en diagonale. Une réponse longue, comme un bilan ou un rapport, suit ce plan :

1. Le résultat en une ou deux phrases, sans titre au-dessus.
2. Une partie `##` par sujet : les exceptions au résultat, puis ce qui demande une action, puis ce qui est pour mémoire.
3. Dans chaque partie, une seule forme principale : un tableau, une liste ou un paragraphe.

Règles propres au panneau :

- De vrais titres `##`, jamais une ligne en gras à la place. Pas de titre `#`, réservé aux fichiers.
- Des titres dès qu'il y a au moins deux sujets différents. En dessous, garder des phrases.
- Trois colonnes au plus par tableau, sans colonne de numéros.
- Une à deux lignes par puce, avec le mot important au début.
- Dire chaque information une seule fois, pas dans le tableau puis dans le texte.

### Ne montrer que ce qui diffère

Avant d'écrire un tableau de suivi, chercher ce qui se répète :

- Une colonne où toutes les valeurs sont pareilles disparaît et devient une phrase : « Les 12 services sont à jour. »
- Des lignes identiques se regroupent en un nombre. Seules les exceptions restent, en liste ou en tableau.
- Pas de colonne remplie de coches. Écrire l'état en mots, seulement là où il change.
- Garder les noms des éléments regroupés s'ils sont utiles, en une phrase à la fin.
- Donner le tableau complet si la personne le demande.

Exemple, pour un tableau de 12 lignes où 10 sont identiques :

```markdown
Les 12 services sont migrés. Deux ont une particularité.

## Exceptions

| Service  | Particularité                |
| :------- | :--------------------------- |
| paiement | Branche `essai-carte` gardée |
| courrier | Fichier `local.yml` supprimé |

## À faire au prochain déploiement

- **Base de données :** créer `db_stock`.
- **Cache :** vider celui de `catalogue`.
```

## Tableaux

- Quatre colonnes au plus, avec des cellules de quelques mots. Les explications vont sous le tableau.
- Première colonne : le nom de l'élément comparé. Unité dans l'en-tête quand elle est la même partout.
- Texte aligné à gauche (`:---`), nombres alignés à droite (`---:`).
- Aligner les barres verticales dans le fichier source, avec des espaces.
- Écrire `\|` pour une barre verticale dans une cellule, même dans du code.
- Mettre `—` quand une valeur n'existe pas et la raison donnée par le texte (« non mesuré ») ou « à préciser » quand elle manque. Ne jamais l'inventer.
- Un tableau d'une seule ligne ou d'une seule colonne devient une liste.

Quand il y a trop de colonnes :

- Peu d'éléments, beaucoup de critères : inverser, avec les critères en lignes.
- Beaucoup des deux : couper en deux tableaux par thème, avec la même première colonne.

Exemple :

```markdown
| Offre   | Usage        | Prix par mois |
| :------ | :----------- | ------------: |
| Gratuit | Essai        |           0 € |
| Pro     | Usage normal |           5 € |
```

## Pièges de l'aperçu de VS Code

- Un simple retour à la ligne est ignoré : les deux lignes se collent. Faire deux paragraphes ou une liste.
- Une sous-liste s'indente sous le texte de son parent : deux espaces après `-`, trois après `1.`.
- Un bloc de code placé dans une étape numérotée s'indente aussi, sinon il coupe la liste en deux.
- Les encadrés `> [!NOTE]` de GitHub ne s'affichent pas partout. Préférer `> **Attention :** ...`.
- Pour montrer du Markdown qui contient des blocs de code, entourer avec quatre accents graves.

## Remettre en forme un fichier existant

1. Lire tout le fichier.
2. Changer la mise en forme sans changer le sens, les chiffres, les liens, le code ni l'en-tête `---`.
3. Garder la langue, le ton et les mots d'origine. Signaler une erreur de fond au lieu de la corriger en silence.
4. Garder les titres auxquels des liens internes (`#titre`) renvoient, ou mettre ces liens à jour.
5. Relire le résultat avec la liste ci-dessous.
6. Dire en une ligne ce qui a changé.

À vérifier avant de rendre :

- Chaque ligne d'un tableau a le même nombre de cellules que l'en-tête.
- Chaque bloc de code est fermé et a un langage (`text` si aucun ne convient).
- Aucun niveau de titre n'est sauté.
- Aucune information de l'original n'a disparu. Un regroupement (« les 12 services ») compte comme une information gardée.

## Afficher l'aperçu dans VS Code

Si la personne voit du Markdown brut, lui indiquer :

- `Ctrl+Shift+V` ouvre l'aperçu (`Cmd+Shift+V` sur Mac).
- `Ctrl+K` puis `V` l'ouvre à côté du fichier (`Cmd+K` puis `V` sur Mac).

Pour ouvrir les fichiers `.md` directement en aperçu, ajouter ceci dans `settings.json`, seulement si elle le demande :

```json
"workbench.editorAssociations": {
  "*.md": "vscode.markdown.preview.editor"
}
```
