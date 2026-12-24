// Fichier généré par build.mjs : modifier content/ ou le SKILL.md, puis lancer « npm run build ».
const DEMOS = {
 "fr": {
  "texte": {
   "avant": {
    "preview": "<p>L'installation prend environ dix minutes. Elle se fait en quatre étapes, toutes dans le terminal. Node lance l'app, et Docker lance la base de données à côté. Tu n'as donc pas besoin d'installer PostgreSQL sur ton PC. La première fois, Docker télécharge l'image de la base. C'est le moment le plus long, et les lancements suivants sont presque immédiats.</p>\n",
    "source": "<span class=\"ln \">L'installation prend environ dix minutes. Elle se fait en quatre étapes, toutes dans le terminal. Node lance l'app, et Docker lance la base de données à côté. Tu n'as donc pas besoin d'installer PostgreSQL sur ton PC. La première fois, Docker télécharge l'image de la base. C'est le moment le plus long, et les lancements suivants sont presque immédiats.</span>"
   },
   "apres": {
    "preview": "<p>L'installation prend environ <strong>dix minutes</strong>. Elle se fait en quatre étapes, toutes dans le terminal.</p>\n<p>Node lance l'app, et Docker lance la base de données à côté. Tu n'as donc pas besoin d'installer PostgreSQL sur ton PC.</p>\n<p>La première fois, Docker télécharge l'image de la base. C'est le moment le plus long, et les lancements suivants sont presque immédiats.</p>\n",
    "source": "<span class=\"ln \">L'installation prend environ <b>**dix minutes**</b>. Elle se fait en quatre étapes, toutes dans le terminal.</span><span class=\"ln \"> </span><span class=\"ln \">Node lance l'app, et Docker lance la base de données à côté. Tu n'as donc pas besoin d'installer PostgreSQL sur ton PC.</span><span class=\"ln \"> </span><span class=\"ln \">La première fois, Docker télécharge l'image de la base. C'est le moment le plus long, et les lancements suivants sont presque immédiats.</span>"
   }
  },
  "tableau": {
   "avant": {
    "preview": "<p>Outils nécessaires : Node version 22 pour lancer l'app, pnpm version 10 pour installer les paquets, Docker version 27 pour lancer la base, Git version 2 pour cloner le dépôt.</p>\n",
    "source": "<span class=\"ln \">Outils nécessaires : Node version 22 pour lancer l'app, pnpm version 10 pour installer les paquets, Docker version 27 pour lancer la base, Git version 2 pour cloner le dépôt.</span>"
   },
   "apres": {
    "preview": "<h2>Outils nécessaires</h2>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th style=\"text-align:left\">Outil</th>\n<th style=\"text-align:right\">Version</th>\n<th style=\"text-align:left\">Rôle</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td style=\"text-align:left\">Node</td>\n<td style=\"text-align:right\">22</td>\n<td style=\"text-align:left\">Lancer l'app</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">pnpm</td>\n<td style=\"text-align:right\">10</td>\n<td style=\"text-align:left\">Installer les paquets</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">Docker</td>\n<td style=\"text-align:right\">27</td>\n<td style=\"text-align:left\">Lancer la base</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">Git</td>\n<td style=\"text-align:right\">2</td>\n<td style=\"text-align:left\">Cloner le dépôt</td>\n</tr>\n</tbody>\n</table></div>\n",
    "source": "<span class=\"ln head\">## Outils nécessaires</span><span class=\"ln \"> </span><span class=\"ln row\"><s>|</s> Outil  <s>|</s> Version <s>|</s> Rôle                  <s>|</s></span><span class=\"ln row\"><s>|</s> :----- <s>|</s> ------: <s>|</s> :-------------------- <s>|</s></span><span class=\"ln row\"><s>|</s> Node   <s>|</s>      22 <s>|</s> Lancer l'app          <s>|</s></span><span class=\"ln row\"><s>|</s> pnpm   <s>|</s>      10 <s>|</s> Installer les paquets <s>|</s></span><span class=\"ln row\"><s>|</s> Docker <s>|</s>      27 <s>|</s> Lancer la base        <s>|</s></span><span class=\"ln row\"><s>|</s> Git    <s>|</s>       2 <s>|</s> Cloner le dépôt       <s>|</s></span>"
   }
  },
  "etapes": {
   "avant": {
    "preview": "<p>Étapes : 1) cloner le dépôt, 2) installer les paquets, 3) lancer la base, 4) lancer l'app.</p>\n",
    "source": "<span class=\"ln \">Étapes : 1) cloner le dépôt, 2) installer les paquets, 3) lancer la base, 4) lancer l'app.</span>"
   },
   "apres": {
    "preview": "<h2>Étapes</h2>\n<ol>\n<li>Cloner le dépôt.</li>\n<li>Installer les paquets.</li>\n<li>Lancer la base.</li>\n<li>Lancer l'app.</li>\n</ol>\n",
    "source": "<span class=\"ln head\">## Étapes</span><span class=\"ln \"> </span><span class=\"ln \"><em>1.</em> Cloner le dépôt.</span><span class=\"ln \"><em>2.</em> Installer les paquets.</span><span class=\"ln \"><em>3.</em> Lancer la base.</span><span class=\"ln \"><em>4.</em> Lancer l'app.</span>"
   }
  },
  "code": {
   "avant": {
    "preview": "<p>Commandes : git clone <a href=\"https://exemple.fr/projet.git\">https://exemple.fr/projet.git</a> puis cd projet puis pnpm install puis docker compose up -d puis pnpm dev</p>\n",
    "source": "<span class=\"ln \">Commandes : git clone <u>https://exemple.fr/projet.git</u> puis cd projet puis pnpm install puis docker compose up -d puis pnpm dev</span>"
   },
   "apres": {
    "preview": "<h2>Commandes</h2>\n<pre><code class=\"language-bash\">git clone https://exemple.fr/projet.git\ncd projet\npnpm install\ndocker compose up -d\npnpm dev\n</code></pre>\n",
    "source": "<span class=\"ln head\">## Commandes</span><span class=\"ln \"> </span><span class=\"ln fence\">```bash</span><span class=\"ln fence\">git clone https://exemple.fr/projet.git</span><span class=\"ln fence\">cd projet</span><span class=\"ln fence\">pnpm install</span><span class=\"ln fence\">docker compose up -d</span><span class=\"ln fence\">pnpm dev</span><span class=\"ln fence\">```</span>"
   }
  },
  "points": {
   "avant": {
    "preview": "<p>À savoir : l'app s'ouvre sur <a href=\"http://localhost:3000\">http://localhost:3000</a>, la base contient des données de test, et il ne faut pas utiliser npm, sinon le fichier de verrouillage est cassé.</p>\n",
    "source": "<span class=\"ln \">À savoir : l'app s'ouvre sur <u>http://localhost:3000</u>, la base contient des données de test, et il ne faut pas utiliser npm, sinon le fichier de verrouillage est cassé.</span>"
   },
   "apres": {
    "preview": "<h2>À savoir</h2>\n<ul>\n<li><strong>Adresse :</strong> l'app s'ouvre sur <code>http://localhost:3000</code>.</li>\n<li><strong>Données :</strong> la base contient des données de test.</li>\n<li><strong>Paquets :</strong> il ne faut pas utiliser <code>npm</code>, sinon le fichier de verrouillage est cassé.</li>\n</ul>\n",
    "source": "<span class=\"ln head\">## À savoir</span><span class=\"ln \"> </span><span class=\"ln \"><em>-</em> <b>**Adresse :**</b> l'app s'ouvre sur <i class=\"t-code\">`<u>http://localhost:3000`</i></u>.</span><span class=\"ln \"><em>-</em> <b>**Données :**</b> la base contient des données de test.</span><span class=\"ln \"><em>-</em> <b>**Paquets :**</b> il ne faut pas utiliser <i class=\"t-code\">`npm`</i>, sinon le fichier de verrouillage est cassé.</span>"
   }
  }
 },
 "en": {
  "texte": {
   "avant": {
    "preview": "<p>Setup takes about ten minutes. It has four steps, all in the terminal. Node runs the app, and Docker runs the database next to it. So you don't need to install PostgreSQL on your computer. The first time, Docker downloads the database image. That is the longest part, and later starts are almost instant.</p>\n",
    "source": "<span class=\"ln \">Setup takes about ten minutes. It has four steps, all in the terminal. Node runs the app, and Docker runs the database next to it. So you don't need to install PostgreSQL on your computer. The first time, Docker downloads the database image. That is the longest part, and later starts are almost instant.</span>"
   },
   "apres": {
    "preview": "<p>Setup takes about <strong>ten minutes</strong>. It has four steps, all in the terminal.</p>\n<p>Node runs the app, and Docker runs the database next to it. So you don't need to install PostgreSQL on your computer.</p>\n<p>The first time, Docker downloads the database image. That is the longest part, and later starts are almost instant.</p>\n",
    "source": "<span class=\"ln \">Setup takes about <b>**ten minutes**</b>. It has four steps, all in the terminal.</span><span class=\"ln \"> </span><span class=\"ln \">Node runs the app, and Docker runs the database next to it. So you don't need to install PostgreSQL on your computer.</span><span class=\"ln \"> </span><span class=\"ln \">The first time, Docker downloads the database image. That is the longest part, and later starts are almost instant.</span>"
   }
  },
  "tableau": {
   "avant": {
    "preview": "<p>Required tools: Node version 22 to run the app, pnpm version 10 to install the packages, Docker version 27 to run the database, Git version 2 to clone the repo.</p>\n",
    "source": "<span class=\"ln \">Required tools: Node version 22 to run the app, pnpm version 10 to install the packages, Docker version 27 to run the database, Git version 2 to clone the repo.</span>"
   },
   "apres": {
    "preview": "<h2>Required tools</h2>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th style=\"text-align:left\">Tool</th>\n<th style=\"text-align:right\">Version</th>\n<th style=\"text-align:left\">Role</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td style=\"text-align:left\">Node</td>\n<td style=\"text-align:right\">22</td>\n<td style=\"text-align:left\">Run the app</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">pnpm</td>\n<td style=\"text-align:right\">10</td>\n<td style=\"text-align:left\">Install the packages</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">Docker</td>\n<td style=\"text-align:right\">27</td>\n<td style=\"text-align:left\">Run the database</td>\n</tr>\n<tr>\n<td style=\"text-align:left\">Git</td>\n<td style=\"text-align:right\">2</td>\n<td style=\"text-align:left\">Clone the repo</td>\n</tr>\n</tbody>\n</table></div>\n",
    "source": "<span class=\"ln head\">## Required tools</span><span class=\"ln \"> </span><span class=\"ln row\"><s>|</s> Tool   <s>|</s> Version <s>|</s> Role                 <s>|</s></span><span class=\"ln row\"><s>|</s> :----- <s>|</s> ------: <s>|</s> :------------------- <s>|</s></span><span class=\"ln row\"><s>|</s> Node   <s>|</s>      22 <s>|</s> Run the app          <s>|</s></span><span class=\"ln row\"><s>|</s> pnpm   <s>|</s>      10 <s>|</s> Install the packages <s>|</s></span><span class=\"ln row\"><s>|</s> Docker <s>|</s>      27 <s>|</s> Run the database     <s>|</s></span><span class=\"ln row\"><s>|</s> Git    <s>|</s>       2 <s>|</s> Clone the repo       <s>|</s></span>"
   }
  },
  "etapes": {
   "avant": {
    "preview": "<p>Steps: 1) clone the repo, 2) install the packages, 3) start the database, 4) start the app.</p>\n",
    "source": "<span class=\"ln \">Steps: 1) clone the repo, 2) install the packages, 3) start the database, 4) start the app.</span>"
   },
   "apres": {
    "preview": "<h2>Steps</h2>\n<ol>\n<li>Clone the repo.</li>\n<li>Install the packages.</li>\n<li>Start the database.</li>\n<li>Start the app.</li>\n</ol>\n",
    "source": "<span class=\"ln head\">## Steps</span><span class=\"ln \"> </span><span class=\"ln \"><em>1.</em> Clone the repo.</span><span class=\"ln \"><em>2.</em> Install the packages.</span><span class=\"ln \"><em>3.</em> Start the database.</span><span class=\"ln \"><em>4.</em> Start the app.</span>"
   }
  },
  "code": {
   "avant": {
    "preview": "<p>Commands: git clone <a href=\"https://example.com/project.git\">https://example.com/project.git</a> then cd project then pnpm install then docker compose up -d then pnpm dev</p>\n",
    "source": "<span class=\"ln \">Commands: git clone <u>https://example.com/project.git</u> then cd project then pnpm install then docker compose up -d then pnpm dev</span>"
   },
   "apres": {
    "preview": "<h2>Commands</h2>\n<pre><code class=\"language-bash\">git clone https://example.com/project.git\ncd project\npnpm install\ndocker compose up -d\npnpm dev\n</code></pre>\n",
    "source": "<span class=\"ln head\">## Commands</span><span class=\"ln \"> </span><span class=\"ln fence\">```bash</span><span class=\"ln fence\">git clone https://example.com/project.git</span><span class=\"ln fence\">cd project</span><span class=\"ln fence\">pnpm install</span><span class=\"ln fence\">docker compose up -d</span><span class=\"ln fence\">pnpm dev</span><span class=\"ln fence\">```</span>"
   }
  },
  "points": {
   "avant": {
    "preview": "<p>Good to know: the app opens at <a href=\"http://localhost:3000\">http://localhost:3000</a>, the database contains test data, and you must not use npm, or the lockfile breaks.</p>\n",
    "source": "<span class=\"ln \">Good to know: the app opens at <u>http://localhost:3000</u>, the database contains test data, and you must not use npm, or the lockfile breaks.</span>"
   },
   "apres": {
    "preview": "<h2>Good to know</h2>\n<ul>\n<li><strong>Address:</strong> the app opens at <code>http://localhost:3000</code>.</li>\n<li><strong>Data:</strong> the database contains test data.</li>\n<li><strong>Packages:</strong> you must not use <code>npm</code>, or the lockfile breaks.</li>\n</ul>\n",
    "source": "<span class=\"ln head\">## Good to know</span><span class=\"ln \"> </span><span class=\"ln \"><em>-</em> <b>**Address:**</b> the app opens at <i class=\"t-code\">`<u>http://localhost:3000`</i></u>.</span><span class=\"ln \"><em>-</em> <b>**Data:**</b> the database contains test data.</span><span class=\"ln \"><em>-</em> <b>**Packages:**</b> you must not use <i class=\"t-code\">`npm`</i>, or the lockfile breaks.</span>"
   }
  }
 }
};
const SKILL = "---\nname: markdown-clair\ndescription: \"Met en forme les réponses du chat dans VS Code et les fichiers .md : résumé, titres, tableaux courts, listes, code. À utiliser pour toute réponse longue, avec /markdown-clair ou « rends ça joli ».\"\n---\n\n# Markdown clair\n\nObjectif : un texte organisé comme un bon fichier `.md`, agréable à lire dans le panneau de discussion de VS Code et dans l'aperçu Markdown, et encore lisible en texte brut.\n\nAvec un fichier ou un texte fourni, le remettre en forme. Sans rien de fourni, appliquer ces règles à toutes les réponses suivantes et aux fichiers `.md` de la conversation, sans attendre qu'on le redemande.\n\n## Choisir la forme\n\nPartir du contenu, pas de la décoration :\n\n| Le contenu                                    | La forme                          |\n| :-------------------------------------------- | :-------------------------------- |\n| Plusieurs éléments comparés, mêmes critères   | Tableau                           |\n| Étapes à suivre dans l'ordre                  | Liste numérotée                   |\n| Éléments sans ordre, une idée chacun          | Liste à puces                     |\n| Un raisonnement, une explication              | Paragraphes courts                |\n| Commande, code, configuration, sortie console | Bloc de code avec son langage     |\n| Un avertissement à ne pas manquer             | Citation qui commence par du gras |\n| Un enchaînement avec des branches             | Schéma `mermaid`, sur demande     |\n\nUne réponse de quelques phrases reste en phrases : ni titre, ni tableau, ni liste.\n\n## Règles générales\n\n1. Commencer par la réponse ou le résumé, en une ou deux phrases.\n2. Un seul titre `#` par fichier, puis `##` et `###` sans sauter de niveau.\n3. Des titres courts qui disent ce que contient la partie, sans deux-points à la fin.\n4. Une ligne vide avant et après chaque titre, liste, tableau, citation et bloc de code.\n5. Paragraphes de trois phrases au plus.\n6. Gras réservé à ce que l'œil doit trouver en premier, jamais une phrase entière. Pas d'emoji, sauf demande.\n7. Noms de fichiers, commandes, touches et variables entre accents graves.\n8. Liens avec un texte qui dit où ils mènent, pas « ici ».\n\n## Réponses dans le panneau de discussion\n\nLe panneau est étroit et la personne lit en diagonale. Une réponse longue, comme un bilan ou un rapport, suit ce plan :\n\n1. Le résultat en une ou deux phrases, sans titre au-dessus.\n2. Une partie `##` par sujet : les exceptions au résultat, puis ce qui demande une action, puis ce qui est pour mémoire.\n3. Dans chaque partie, une seule forme principale : un tableau, une liste ou un paragraphe.\n\nRègles propres au panneau :\n\n- De vrais titres `##`, jamais une ligne en gras à la place. Pas de titre `#`, réservé aux fichiers.\n- Des titres dès qu'il y a au moins deux sujets différents. En dessous, garder des phrases.\n- Trois colonnes au plus par tableau, sans colonne de numéros.\n- Une à deux lignes par puce, avec le mot important au début.\n- Dire chaque information une seule fois, pas dans le tableau puis dans le texte.\n\n### Ne montrer que ce qui diffère\n\nAvant d'écrire un tableau de suivi, chercher ce qui se répète :\n\n- Une colonne où toutes les valeurs sont pareilles disparaît et devient une phrase : « Les 12 services sont à jour. »\n- Des lignes identiques se regroupent en un nombre. Seules les exceptions restent, en liste ou en tableau.\n- Pas de colonne remplie de coches. Écrire l'état en mots, seulement là où il change.\n- Garder les noms des éléments regroupés s'ils sont utiles, en une phrase à la fin.\n- Donner le tableau complet si la personne le demande.\n\nExemple, pour un tableau de 12 lignes où 10 sont identiques :\n\n```markdown\nLes 12 services sont migrés. Deux ont une particularité.\n\n## Exceptions\n\n| Service  | Particularité                |\n| :------- | :--------------------------- |\n| paiement | Branche `essai-carte` gardée |\n| courrier | Fichier `local.yml` supprimé |\n\n## À faire au prochain déploiement\n\n- **Base de données :** créer `db_stock`.\n- **Cache :** vider celui de `catalogue`.\n```\n\n## Tableaux\n\n- Quatre colonnes au plus, avec des cellules de quelques mots. Les explications vont sous le tableau.\n- Première colonne : le nom de l'élément comparé. Unité dans l'en-tête quand elle est la même partout.\n- Texte aligné à gauche (`:---`), nombres alignés à droite (`---:`).\n- Aligner les barres verticales dans le fichier source, avec des espaces.\n- Écrire `\\|` pour une barre verticale dans une cellule, même dans du code.\n- Mettre `—` quand une valeur n'existe pas et la raison donnée par le texte (« non mesuré ») ou « à préciser » quand elle manque. Ne jamais l'inventer.\n- Un tableau d'une seule ligne ou d'une seule colonne devient une liste.\n\nQuand il y a trop de colonnes :\n\n- Peu d'éléments, beaucoup de critères : inverser, avec les critères en lignes.\n- Beaucoup des deux : couper en deux tableaux par thème, avec la même première colonne.\n\nExemple :\n\n```markdown\n| Offre   | Usage        | Prix par mois |\n| :------ | :----------- | ------------: |\n| Gratuit | Essai        |           0 € |\n| Pro     | Usage normal |           5 € |\n```\n\n## Pièges de l'aperçu de VS Code\n\n- Un simple retour à la ligne est ignoré : les deux lignes se collent. Faire deux paragraphes ou une liste.\n- Une sous-liste s'indente sous le texte de son parent : deux espaces après `-`, trois après `1.`.\n- Un bloc de code placé dans une étape numérotée s'indente aussi, sinon il coupe la liste en deux.\n- Les encadrés `> [!NOTE]` de GitHub ne s'affichent pas partout. Préférer `> **Attention :** ...`.\n- Pour montrer du Markdown qui contient des blocs de code, entourer avec quatre accents graves.\n\n## Remettre en forme un fichier existant\n\n1. Lire tout le fichier.\n2. Changer la mise en forme sans changer le sens, les chiffres, les liens, le code ni l'en-tête `---`.\n3. Garder la langue, le ton et les mots d'origine. Signaler une erreur de fond au lieu de la corriger en silence.\n4. Garder les titres auxquels des liens internes (`#titre`) renvoient, ou mettre ces liens à jour.\n5. Relire le résultat avec la liste ci-dessous.\n6. Dire en une ligne ce qui a changé.\n\nÀ vérifier avant de rendre :\n\n- Chaque ligne d'un tableau a le même nombre de cellules que l'en-tête.\n- Chaque bloc de code est fermé et a un langage (`text` si aucun ne convient).\n- Aucun niveau de titre n'est sauté.\n- Aucune information de l'original n'a disparu. Un regroupement (« les 12 services ») compte comme une information gardée.\n\n## Afficher l'aperçu dans VS Code\n\nSi la personne voit du Markdown brut, lui indiquer :\n\n- `Ctrl+Shift+V` ouvre l'aperçu (`Cmd+Shift+V` sur Mac).\n- `Ctrl+K` puis `V` l'ouvre à côté du fichier (`Cmd+K` puis `V` sur Mac).\n\nPour ouvrir les fichiers `.md` directement en aperçu, ajouter ceci dans `settings.json`, seulement si elle le demande :\n\n```json\n\"workbench.editorAssociations\": {\n  \"*.md\": \"vscode.markdown.preview.editor\"\n}\n```\n";
