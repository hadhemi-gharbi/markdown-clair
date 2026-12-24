# markdown-clair

Un skill qui rend le Markdown agréable à lire dans l'aperçu de VS Code : titres nets, tableaux clairs, listes et blocs de code propres.

![Le même fichier avant et après](exemples/apercu.png)

Les deux fichiers de l'image : [avant](exemples/avant.md) et [après](exemples/apres.md).

## Télécharger

1. Ouvrir [markdown-clair.zip](markdown-clair.zip) et cliquer sur le bouton de téléchargement.
2. Garder le fichier tel quel, sans le décompresser.
3. L'importer depuis la page des plugins de son compte, avec « Upload plugin ».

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

Le site est dans [site](site), en HTML, CSS et JavaScript simples. Les exemples sont dans `site/content/fr` et `site/content/en`, et les textes anglais de la page dans `site/public/lang.js`.

Après un changement des exemples ou du skill, reconstruire les données :

```bash
cd site
npm install
npm run build
```

Cloudflare publie le dossier `site/public` à chaque envoi sur `main`.
