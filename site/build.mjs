// Transforme content/fr et content/en en public/data.js, avec markdown-it (le moteur de l'aperçu de VS Code).
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({ html: false, linkify: true, breaks: false });
const read = (f) => readFileSync(new URL(`content/${f}`, import.meta.url), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Les tableaux défilent dans leur propre cadre sur petit écran.
const preview = (s) => md.render(s)
  .replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>');

const inline = (s) => esc(s)
  .replace(/`[^`]+`/g, '<i class="t-code">$&</i>')
  .replace(/\*\*[^*]+\*\*/g, '<b>$&</b>')
  .replace(/https?:\/\/[^\s)]+/g, '<u>$&</u>');

function source(s) {
  let fence = false;
  return s.trimEnd().split('\n').map((line) => {
    let cls = '', body;
    if (/^\s*```/.test(line)) { fence = !fence; body = esc(line); cls = 'fence'; }
    else if (fence) { body = esc(line); cls = 'fence'; }
    else if (/^#/.test(line)) { body = esc(line); cls = 'head'; }
    else if (/^\|/.test(line)) { body = inline(line).replace(/\|/g, '<s>|</s>'); cls = 'row'; }
    else if (/^> /.test(line)) { body = inline(line); cls = 'quote'; }
    else body = inline(line).replace(/^(\d+\.|-)(?= )/, '<em>$1</em>');
    return `<span class="ln ${cls}">${body || ' '}</span>`;
  }).join('');
}

const lines = (s) => s.trimEnd().split('\n').length;
const texts = {
  fr: [
    { id: 'reponse', talk: true, prompt: 'Où en est la migration ?' },
    { id: 'README', prompt: '/markdown-clair remets README.md au propre',
      reply: 'Les prérequis et les temps de réponse sont devenus des tableaux, et les étapes forment une seule liste. Tous les chiffres sont conservés.' },
    { id: 'reunion', prompt: '/markdown-clair rends reunion.md lisible',
      reply: 'Le résumé passe en premier et les tâches sont dans un tableau. Personne n’est indiqué pour le mail de bienvenue : j’ai écrit « à préciser ».' },
    { id: 'offres', prompt: '/markdown-clair ce tableau est trop large',
      reply: 'J’ai inversé le tableau de offres.md : les critères sont en lignes, il passe de 8 colonnes à 4. Aucune valeur n’a changé.' },
  ],
  en: [
    { id: 'answer', talk: true, prompt: 'Where are we with the migration?' },
    { id: 'README', prompt: '/markdown-clair clean up README.md',
      reply: 'The requirements and response times are now tables, and the steps form a single list. Every number is unchanged.' },
    { id: 'meeting', prompt: '/markdown-clair make meeting.md readable',
      reply: 'The summary comes first and the tasks are in a table. Nobody is named for the welcome email, so I wrote “TBD”.' },
    { id: 'plans', prompt: '/markdown-clair this table is too wide',
      reply: 'I flipped the table in plans.md: the criteria are now rows, so it goes from 8 columns to 4. No value has changed.' },
  ],
};
const demos = Object.fromEntries(Object.entries(texts).map(([lang, list]) => [lang, list.map((d) => {
  const a = read(`${lang}/${d.id}.avant.md`), b = read(`${lang}/${d.id}.apres.md`);
  return { ...d, file: `${d.id}.md`, lines: lines(a), newLines: lines(b),
    avant: { preview: preview(a), source: source(a) }, apres: { preview: preview(b), source: source(b) } };
})]));

writeFileSync(new URL('public/data.js', import.meta.url),
  `// Fichier généré par build.mjs : modifier content/ ou le SKILL.md, puis lancer « npm run build ».\nconst DEMOS = ${JSON.stringify(demos, null, 1)};\nconst SKILL = ${JSON.stringify(readFileSync(new URL('../markdown-clair/SKILL.md', import.meta.url), 'utf8'))};\n`);

// Chaque fichier reçoit son empreinte dans index.html : un navigateur ne mélange jamais deux versions.
const page = new URL('public/index.html', import.meta.url);
writeFileSync(page, readFileSync(page, 'utf8').replace(/(href|src)="(style\.css|lang\.js|data\.js|app\.js)(\?v=\w+)?"/g, (_, attr, file) => {
  const hash = createHash('sha256').update(readFileSync(new URL(`public/${file}`, import.meta.url))).digest('hex').slice(0, 10);
  return `${attr}="${file}?v=${hash}"`;
}));
