---
name: markdown-clair
description: Met en forme les réponses et les fichiers .md pour une lecture claire dans l'aperçu Markdown de VS Code (titres, tableaux, listes, code). À utiliser avec /markdown-clair ou « rends ça joli ».
---

# Markdown clair

Objectif : un texte agréable à lire dans l'aperçu Markdown de VS Code, et encore lisible en texte brut.

Avec un fichier ou un texte fourni, le remettre en forme. Sans rien de fourni, appliquer ces règles aux réponses et aux fichiers `.md` de la conversation.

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
- Aucune information de l'original n'a disparu.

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
