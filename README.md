# markdown-clair

Un skill qui transforme une réponse longue ou un fichier `.md` en page mise en scène comme une affiche : la conclusion en géant, puis des formes choisies selon le contenu.

Créé par [Hadhami Gharbi](https://hadhamigharbi.dev).

![Un bilan de migration, avec un titre géant, un mur de mots, des barres et quatre étapes](exemples/bilan.png)

## D'autres contenus, d'autres formes

| Le contenu       | La page                                                                                                |
| :--------------- | :----------------------------------------------------------------------------------------------------- |
| Une comparaison  | [Image](exemples/comparaison.png), [page](exemples/comparaison.html)                                   |
| Un guide         | [Image](exemples/guide.png), [page](exemples/guide.html)                                               |
| Un fichier `.md` | [Fichier de départ](exemples/reunion.md), [image](exemples/reunion.png), [page](exemples/reunion.html) |

Tous les exemples sont inventés. GitHub montre le code des pages : les télécharger pour les ouvrir dans un navigateur.

Chaque page est un seul fichier, polices comprises, qui s'ouvre sans connexion. Elle suit le mode clair ou sombre de l'ordinateur et s'adapte au téléphone.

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

### Mettre à jour

Taper `/plugin`, aller dans l'onglet « Marketplaces », choisir `markdown-clair`, puis « Update marketplace ». Lancer ensuite `/reload-plugins`.

Avec le zip, télécharger le nouveau et l'importer à la place de l'ancien.

## Utiliser

| Demande                                          | Résultat                                             |
| :----------------------------------------------- | :--------------------------------------------------- |
| La commande, seule                               | Les réponses longues suivantes deviennent des pages  |
| La commande, puis « remets en forme README.md »  | Le fichier est rangé, et sa page est créée à côté    |
| La commande, puis « fais une page de README.md » | La page seule, le fichier ne change pas              |
| La commande, puis « compare ces trois offres »   | Une page avec la comparaison, un résumé dans le chat |

La page s'ouvre dans le navigateur. Pour la voir dans VS Code quand elle est dans le projet : clic droit sur le fichier `.html`, puis « Open in Integrated Browser ».

Le panneau de discussion garde son apparence habituelle : le design est dans la page.

## Modifier le skill

- Les règles sont dans [markdown-clair/SKILL.md](markdown-clair/SKILL.md).
- Les couleurs, les tailles et le script sont dans [markdown-clair/modele](markdown-clair/modele). Dans `debut.html`, les deux longues lignes à la fin du style sont les polices.

Après une modification, augmenter `version` dans `markdown-clair/.claude-plugin/plugin.json`, sinon les personnes qui ont déjà le plugin ne reçoivent rien. Puis refaire le zip :

```bash
rm markdown-clair.zip
zip -r markdown-clair.zip markdown-clair
```

Les polices Anybody et Hanken Grotesk sont sous [licence OFL](markdown-clair/modele/POLICES.txt).

## Le site de démonstration

Le site est dans [site](site), en HTML, CSS et JavaScript simples. Les réponses comparées, sans et avec le skill, sont dans `site/content/fr` et `site/content/en`. Les pages françaises viennent de `exemples`, et les textes anglais du site sont dans `site/public/lang.js`. La construction copie aussi `markdown-clair.zip`, que le site propose en téléchargement.

Après un changement des exemples ou du skill, reconstruire les données :

```bash
cd site
npm install
npm run build
```

Cloudflare publie le dossier `site/public` à chaque envoi sur `main`.
