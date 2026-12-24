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
  .replace(/https?:\/\/[^\s)]*[^\s),.]/g, '<u>$&</u>');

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

// Chaque choix du site assemble des morceaux de content/<langue>/, dans cet ordre.
const parts = {
  tout: ['texte', 'tableau', 'etapes', 'code', 'points'],
  tableau: ['tableau'],
  listes: ['etapes', 'points'],
  texte: ['texte'],
  code: ['code'],
};
const side = (lang, names, version) => {
  const text = names.map((n) => read(`${lang}/${n}.${version}.md`).trim()).join('\n\n');
  return { preview: preview(text), source: source(text) };
};
const demos = Object.fromEntries(['fr', 'en'].map((lang) => [lang, Object.fromEntries(
  Object.entries(parts).map(([id, names]) => [id, { avant: side(lang, names, 'avant'), apres: side(lang, names, 'apres') }]),
)]));

writeFileSync(new URL('public/data.js', import.meta.url),
  `// Fichier généré par build.mjs : modifier content/ ou le SKILL.md, puis lancer « npm run build ».\nconst DEMOS = ${JSON.stringify(demos, null, 1)};\nconst SKILL = ${JSON.stringify(readFileSync(new URL('../markdown-clair/SKILL.md', import.meta.url), 'utf8'))};\n`);

// Chaque fichier reçoit son empreinte dans index.html : un navigateur ne mélange jamais deux versions.
const page = new URL('public/index.html', import.meta.url);
writeFileSync(page, readFileSync(page, 'utf8').replace(/(href|src)="(style\.css|lang\.js|data\.js|app\.js)(\?v=\w+)?"/g, (_, attr, file) => {
  const hash = createHash('sha256').update(readFileSync(new URL(`public/${file}`, import.meta.url))).digest('hex').slice(0, 10);
  return `${attr}="${file}?v=${hash}"`;
}));
