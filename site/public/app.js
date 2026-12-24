{
  const $ = (s) => document.querySelector(s), $$ = (s) => document.querySelectorAll(s);
  const win = $('.win');
  let pick = 'tout', view = 'preview', lang = 'fr', ui = UI.fr;

  const press = (sel, key, value) => $$(sel).forEach((b) => b.setAttribute('aria-pressed', b.dataset[key] === value));
  const load = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* stockage indisponible */ } };

  function draw() {
    for (const side of ['avant', 'apres']) {
      const el = $(`.${side} .reply`);
      el.className = `reply ${view === 'preview' ? 'md' : 'src'}`;
      el.innerHTML = DEMOS[lang][pick][side][view]; // contenu généré par build.mjs, jamais par un visiteur
      [...el.children].forEach((c, i) => c.style.setProperty('--i', Math.min(i, 10)));
      el.querySelectorAll('a').forEach((a) => a.removeAttribute('href'));
    }
    win.dataset.view = view;
    $$('[data-where]').forEach((w) => { w.textContent = view === 'preview' ? 'Claude Code' : ui.file; });
    press('[data-pick]', 'pick', pick);
    press('.bar [data-view]', 'view', view);
  }
  $$('[data-pick]').forEach((b) => b.addEventListener('click', () => { pick = b.dataset.pick; draw(); }));
  $$('.bar [data-view]').forEach((b) => b.addEventListener('click', () => { view = b.dataset.view; draw(); }));

  function setTheme(to) {
    win.dataset.theme = to;
    press('[data-theme-to]', 'themeTo', to);
  }
  $$('[data-theme-to]').forEach((b) => b.addEventListener('click', () => { setTheme(b.dataset.themeTo); save('theme', b.dataset.themeTo); }));

  // Zip d'un seul fichier, sans compression : le skill se télécharge sans serveur.
  function zip(name, text) {
    const enc = new TextEncoder(), n = enc.encode(name), data = enc.encode(text);
    let crc = -1;
    for (const b of data) { crc ^= b; for (let k = 0; k < 8; k++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0); }
    crc = (crc ^ -1) >>> 0;
    const t = new Date();
    const time = t.getHours() << 11 | t.getMinutes() << 5 | t.getSeconds() >> 1;
    const date = (t.getFullYear() - 1980) << 9 | (t.getMonth() + 1) << 5 | t.getDate();
    const pack = (f) => { const v = new DataView(new ArrayBuffer(f.reduce((a, [s]) => a + s, 0))); let o = 0; for (const [s, x] of f) { s === 2 ? v.setUint16(o, x, true) : v.setUint32(o, x, true); o += s; } return v.buffer; };
    const common = [[2, 20], [2, 0x800], [2, 0], [2, time], [2, date], [4, crc], [4, data.length], [4, data.length], [2, n.length], [2, 0]];
    const local = pack([[4, 0x04034b50], ...common]);
    const central = pack([[4, 0x02014b50], [2, 20], ...common, [2, 0], [2, 0], [2, 0], [4, 0], [4, 0]]);
    const offset = local.byteLength + n.length + data.length;
    const end = pack([[4, 0x06054b50], [2, 0], [2, 0], [2, 1], [2, 1], [4, central.byteLength + n.length], [4, offset], [2, 0]]);
    return new Blob([local, n, data, central, n, end], { type: 'application/zip' });
  }
  const say = (t) => { $('.msg').textContent = t; };

  $$('[data-download]').forEach((b) => b.addEventListener('click', async () => {
    const data = zip('markdown-clair/SKILL.md', SKILL), filename = 'markdown-clair.zip';
    try {
      const host = window.claude?.use ? await window.claude.use('downloads') : null;
      if (host) await host.save({ filename, data });
      else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(data); a.download = filename;
        document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 10000);
      }
      say(ui.ready);
    } catch { say(ui.failed); }
  }));
  $('[data-copy]').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(SKILL); say(ui.copied); }
    catch { say(ui.blocked); }
  });

  // Langue : ?lang=en, puis le dernier choix, puis la langue du navigateur.
  const PAGE_FR = {};
  $$('[data-t]').forEach((el) => { PAGE_FR[el.dataset.t] = el.innerHTML; });
  $$('[data-label]').forEach((el) => { PAGE_FR[el.dataset.label] = el.getAttribute('aria-label'); });
  function setLang(to) {
    lang = to; ui = UI[to];
    const page = to === 'fr' ? PAGE_FR : PAGE_EN;
    document.documentElement.lang = to;
    document.title = ui.title;
    $('meta[name=description]').content = ui.description;
    $$('[data-t]').forEach((el) => { el.innerHTML = page[el.dataset.t]; }); // textes du site, jamais d'un visiteur
    $$('[data-label]').forEach((el) => el.setAttribute('aria-label', page[el.dataset.label]));
    say('');
    press('[data-lang]', 'lang', to);
    draw();
  }
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => { setLang(b.dataset.lang); save('lang', lang); }));

  const known = (l) => (l === 'fr' || l === 'en' ? l : null);
  setTheme(load('theme') === 'light' ? 'light' : 'dark');
  setLang(known(new URLSearchParams(location.search).get('lang')) || known(load('lang')) || (/^fr/i.test(navigator.language) ? 'fr' : 'en'));
}
