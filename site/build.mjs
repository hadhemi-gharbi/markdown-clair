// Prépare public/ : les réponses comparées (data.js), les pages d'exemple (pages/) et le zip du skill.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({ html: false, linkify: true, breaks: false });
const at = (path) => new URL(path, import.meta.url);
const read = (path) => readFileSync(at(path), 'utf8');

// Les tableaux défilent dans leur propre cadre sur petit écran.
const preview = (s) => md.render(s.trim())
  .replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>');

const NAMES = ['bilan', 'comparaison', 'guide', 'reunion'];
const demos = Object.fromEntries(['fr', 'en'].map((lang) => [lang, Object.fromEntries(NAMES.map((name) => [name, {
  // En français, le fichier de départ de « reunion » est celui du dossier exemples/.
  avant: preview(read(lang === 'fr' && name === 'reunion' ? '../exemples/reunion.md' : `content/${lang}/${name}.avant.md`)),
  apres: preview(read(`content/${lang}/${name}.apres.md`)),
}]))]));
writeFileSync(at('public/data.js'), `// Fichier généré par build.mjs : modifier content/, puis lancer « npm run build ».\nconst DEMOS = ${JSON.stringify(demos, null, 1)};\n`);

// Les pages françaises viennent de exemples/. Les anglaises sont assemblées avec le modèle du skill.
const start = read('../markdown-clair/modele/debut.html');
const end = read('../markdown-clair/modele/fin.html').replace('Mis en page avec', 'Designed with').replace(', créé par', ', created by');
for (const lang of ['fr', 'en']) {
  mkdirSync(at(`public/pages/${lang}/`), { recursive: true });
  for (const name of NAMES) {
    writeFileSync(at(`public/pages/${lang}/${name}.html`), lang === 'fr' ? read(`../exemples/${name}.html`) : start + read(`content/en/${name}.html`) + end);
  }
}
copyFileSync(at('../markdown-clair.zip'), at('public/markdown-clair.zip'));

// Chaque fichier reçoit son empreinte dans index.html : un navigateur ne mélange jamais deux versions.
writeFileSync(at('public/index.html'), read('public/index.html').replace(/(href|src)="(style\.css|lang\.js|data\.js|app\.js|markdown-clair\.zip)(\?v=\w+)?"/g, (_, attr, file) => {
  const hash = createHash('sha256').update(readFileSync(at(`public/${file}`))).digest('hex').slice(0, 10);
  return `${attr}="${file}?v=${hash}"`;
}));
