---
name: markdown-clair
description: "Transforme une réponse longue (bilan, comparaison, guide) ou un fichier .md en page web mise en scène comme une affiche, et range le Markdown. Avec /markdown-clair, « rends ça joli » ou « fais-en une page »."
metadata:
  author: Hadhami Gharbi
---

# Markdown clair

Le résultat principal est une page HTML très dessinée, ouverte dans le navigateur : titre géant, bandes de couleur, formes choisies selon le contenu. Le chat, lui, reste court.

## Quand faire une page

| La demande                                      | Le résultat                              |
| :---------------------------------------------- | :--------------------------------------- |
| Un bilan, une comparaison, un guide, un rapport | Une page et un résumé court dans le chat |
| Un fichier `.md` à rendre joli                  | Le fichier rangé, et une page à côté     |
| Un fichier `.md` à transformer en page          | La page seule, sans toucher au fichier   |
| Une question simple, une réponse courte         | Quelques phrases dans le chat, sans page |

Sans rien de fourni avec la commande, appliquer ce tableau à toutes les réponses suivantes de la conversation. Si la personne ne veut pas de page, suivre seulement les règles « Markdown » plus bas.

## Fabriquer la page

Le dossier `modele`, à côté de ce fichier, contient le début et la fin de la page : styles, polices, script. **Ne pas lire `debut.html`** : il contient des polices encodées, très longues. Ne pas réécrire ses styles non plus.

1. Écrire seulement le contenu, un `<header>` puis des `<section>`, dans `contenu.html`, dans un nouveau dossier temporaire.
2. Assembler, en remplaçant `SKILL` par le dossier de ce fichier :

   ```bash
   cat "SKILL/modele/debut.html" contenu.html "SKILL/modele/fin.html" > page.html
   ```

   Sous Windows, avec `cmd` :

   ```bat
   copy /b "SKILL\modele\debut.html"+contenu.html+"SKILL\modele\fin.html" page.html
   ```

3. Ouvrir la page : `xdg-open` sous Linux, `open` sur Mac, `start` sous Windows.
4. Répondre dans le chat : le résultat en deux ou trois phrases, ce qui demande une action, puis le chemin complet de la page. Ne pas y recopier la page.

Pour un fichier `.md`, la page prend le même nom et le même dossier, avec `.html`. Si ce fichier existe déjà et ne vient pas de ce skill, choisir un autre nom. Sinon, la page reste dans le dossier temporaire.

Pour l'afficher dans VS Code quand elle est dans le projet : clic droit sur le fichier, puis « Open in Integrated Browser ».

Si le dossier `modele` est absent, le dire en une ligne et répondre en Markdown.

## Composer la page

La page est une affiche, pas un document décoré. Elle dit la conclusion en très grand, puis le reste par ordre d'importance.

- **Titre :** la conclusion elle-même, pas le sujet. « Tout est migré / Rien n'est déployé », et non « Bilan de la migration ». Une ou deux lignes de 10 à 22 caractères, une par `<span>`, avec une espace entre les deux.
- **Introduction :** une ou deux phrases qui suffisent si la personne ne lit rien d'autre.
- **Sections :** deux à cinq, une idée chacune, avec un titre `h2` court. Un long fichier `.md` peut en avoir plus : garder tout son contenu.
- **Forme :** la choisir d'après le contenu, et ne pas remplir la page avec toutes les formes.
- **Couleurs :** le `header` est `rose`. Ensuite `nuit`, `lilas`, `foret` et `papier`, jamais deux fois la même à la suite. `papier` pour les textes longs, `foret` pour les étapes. Finir de préférence par autre chose que `nuit`, la couleur du pied de page.
- **Texte :** court et concret, sans emoji.

Ne montrer que ce qui diffère : douze éléments dont dix identiques deviennent un mur de mots avec deux mots mis en avant, pas un tableau de douze lignes.

| Le contenu                                     | La forme              |
| :--------------------------------------------- | :-------------------- |
| Beaucoup d'éléments, quelques exceptions       | `mots` puis `notes`   |
| Des quantités à comparer, un avant et un après | `barres`              |
| Des étapes dans l'ordre                        | `etapes`              |
| Deux à quatre nombres qui résument             | `chiffres`            |
| Des options selon plusieurs critères           | `table` avec `choix`  |
| Une phrase à ne pas manquer                    | `blockquote`          |
| Une explication                                | `p`, `h3`, `ul`, `ol` |

### Les formes

Le début de chaque page, avec `lang="en"` si le texte est en anglais :

```html
<header class="rose" lang="fr">
<h1><span>Tout est migré</span> <span>Rien n'est déployé</span></h1>
<p>Les 12 services sont prêts. Il reste quatre étapes avant la mise en ligne.</p>
</header>
```

Mur de mots, avec `<b>` pour les exceptions, et une note par exception :

```html
<section class="nuit">
<h2>12 services, 2 à surveiller</h2>
<div class="mots"><span>accueil</span> <span>panier</span> <b>paiement</b> <b>courrier</b></div>
<div class="notes">
<div><h3>paiement : branche gardée</h3><p><code>essai-carte</code> reste ouverte.</p></div>
<div><h3>courrier : fichier supprimé</h3><p><code>local.yml</code> ne servait plus.</p></div>
</div>
</section>
```

Barres. `--max` est la plus grande valeur de la liste. `--avant` est facultatif : il dessine le contour, et la légende devient alors obligatoire. Des nombres sans unité ni espace, avec un point pour les décimales :

```html
<section class="lilas">
<h2>Les pages répondent plus vite</h2>
<p>Contour : temps de réponse avant. Plein : après.</p>
<ul class="barres" style="--max:1210">
<li style="--avant:1210;--v:460"><b>recherche</b><div><i></i><span>1210 puis 460 ms</span></div></li>
<li style="--avant:420;--v:180"><b>catalogue</b><div><i></i><span>420 puis 180 ms</span></div></li>
</ul>
</section>
```

Si une valeur a augmenté, faire deux lignes simples, une avant et une après, sans `--avant`.

Étapes, dont les numéros s'ajoutent seuls :

```html
<section class="foret">
<h2>Avant la mise en ligne</h2>
<ol class="etapes">
<li><h3>Créer la base</h3><p>Une fois par environnement.</p><pre><code>createdb db_stock</code></pre></li>
<li><h3>Déployer</h3><p>Un service à la fois.</p></li>
</ol>
</section>
```

Chiffres :

```html
<ul class="chiffres"><li><b>2 400 €</b>de budget, dont 600 € de photos</li><li><b>16 jours</b>avant la mise en ligne</li></ul>
```

Tableau. `choix` met en avant une colonne (sur chaque cellule) ou une ligne (sur le `tr`), `n` aligne un nombre à droite, `mark` encadre un état en un ou deux mots, `mark class="fort"` le remplit :

```html
<table>
<thead><tr><th>Critère</th><th>Solo</th><th class="choix">Atelier</th></tr></thead>
<tbody>
<tr><th>Prix par mois</th><td>12 €</td><td class="choix">48 €</td></tr>
<tr><th>Personnes</th><td><mark>1 seule</mark></td><td class="choix"><mark class="fort">10</mark></td></tr>
</tbody>
</table>
```

### Avant de la montrer

- Chaque chiffre, nom et commande vient de la source. Ce qui manque est écrit « à préciser », jamais inventé.
- Dans le texte et le code, `&` devient `&amp;` et `<` devient `&lt;`.
- Aucun mot de passe, clé ou jeton recopié dans la page.
- Aucune balise `style` ou `script` ajoutée. Les couleurs et les tailles viennent du modèle.
- Pour un fichier `.md`, aucune partie, aucun lien et aucune image n'a disparu.
- Garder la signature du pied de page. L'enlever seulement si la personne le demande.

## Markdown

Pour les réponses du chat et les fichiers `.md` :

1. Commencer par le résultat, en une ou deux phrases.
2. Des titres courts dès qu'il y a deux sujets, sans sauter de niveau. Un seul `#` par fichier, aucun dans le chat.
3. Une ligne vide avant et après chaque titre, liste, tableau, citation et bloc de code.
4. Paragraphes de trois phrases au plus, puces de deux lignes au plus. Le gras seulement pour ce que l'œil doit trouver en premier.
5. Noms de fichiers, commandes et variables entre accents graves. Un langage sur chaque bloc de code (`text` si aucun ne convient).
6. Tableaux : trois colonnes au plus dans le chat, quatre dans un fichier, des cellules de quelques mots, les nombres à droite (`---:`), les barres alignées dans la source, `\|` pour une barre dans une cellule.
7. Une colonne où tout est pareil devient une phrase. Des lignes identiques deviennent un nombre.
8. Pas de simple retour à la ligne : l'aperçu de VS Code colle les deux lignes.
9. Dans une liste numérotée, indenter les blocs de code sous leur étape.

### Ranger un fichier existant

1. Lire tout le fichier.
2. Changer la forme sans changer le sens, les chiffres, les liens, le code ni l'en-tête `---`.
3. Garder la langue, le ton et les mots d'origine. Signaler une erreur de fond au lieu de la corriger en silence.
4. Garder les titres visés par des liens internes (`#titre`), ou mettre ces liens à jour.
5. Vérifier que chaque ligne de tableau a le bon nombre de cellules, que chaque bloc de code est fermé et qu'aucune information n'a disparu.
6. Dire en une ligne ce qui a changé.
