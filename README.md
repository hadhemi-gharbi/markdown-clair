# markdown-clair

Un skill qui organise les réponses du chat dans VS Code comme un bon fichier `.md`, et qui remet en forme les fichiers `.md` : résumé d'abord, titres nets, tableaux courts, listes et blocs de code propres.

## Une réponse du chat

![La même réponse avant et après](exemples/reponse.png)

Le texte de l'image : [avant](exemples/reponse-avant.md) et [après](exemples/reponse-apres.md). Le skill change l'organisation du texte, pas la police, les couleurs ni les bordures du panneau.

## Un fichier Markdown

![Le même fichier avant et après](exemples/apercu.png)

Les deux fichiers de l'image : [avant](exemples/avant.md) et [après](exemples/apres.md).

## Installer

### Par commande

Dans une conversation, taper ces deux lignes l'une après l'autre :

```text
/plugin marketplace add hadhemi-gharbi/markdown-clair
/plugin install markdown-clair@markdown-clair
```

Dans le panneau de VS Code, taper `/plugins`, ajouter `hadhemi-gharbi/markdown-clair` dans l'onglet « Marketplaces », puis cliquer sur « Install » dans l'onglet « Plugins ».

Charger ensuite le plugin avec `/reload-plugins`, ou fermer puis rouvrir Claude Code.

La commande du skill devient alors `/markdown-clair:markdown-clair`. Écrire la demande sur la même ligne, par exemple :

```text
/markdown-clair:markdown-clair remets en forme README.md
```

### Avec le zip

1. Ouvrir [markdown-clair.zip](markdown-clair.zip) et cliquer sur le bouton de téléchargement.
2. Garder le fichier tel quel, sans le décompresser.
3. L'importer depuis la page des plugins de son compte, avec « Upload plugin ».

Choisir une seule des deux méthodes, pour ne pas avoir le skill en double.

## Utiliser

| Demande                                 | Résultat                                            |
| :-------------------------------------- | :-------------------------------------------------- |
| `/markdown-clair`                       | Les réponses suivantes sont mises en forme          |
| `/markdown-clair` avec un fichier `.md` | Le fichier est remis en forme, sans changer le sens |
| « rends ça joli »                       | Pareil, sans taper la commande                      |

Pour voir le résultat dans VS Code, ouvrir le fichier `.md` puis faire `Ctrl+Shift+V` (`Cmd+Shift+V` sur Mac).

## Modifier le skill

Toutes les règles sont dans [markdown-clair/SKILL.md](markdown-clair/SKILL.md). Après une modification, refaire le zip :

```bash
rm markdown-clair.zip
zip -r markdown-clair.zip markdown-clair
```

## Le site de démonstration

Le site est dans [site](site), en HTML, CSS et JavaScript simples. L'exemple comparé, sans et avec le skill, est dans `site/content/fr` et `site/content/en`, et les textes anglais de la page dans `site/public/lang.js`.

Après un changement des exemples ou du skill, reconstruire les données :

```bash
cd site
npm install
npm run build
```

Cloudflare publie le dossier `site/public` à chaque envoi sur `main`.
