{
  const $ = (s) => document.querySelector(s), $$ = (s) => document.querySelectorAll(s);
  const win = $('.win');
  let pick = 'tout', view = 'preview', lang = 'fr', ui = UI.fr;

  const press = (sel, key, value) => $$(sel).forEach((b) => b.setAttribute('aria-pressed', b.dataset[key] === value));
  const load = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* stockage indisponible */ } };

  const PARTS = { tout: ['texte', 'tableau', 'etapes', 'code', 'points'], tableau: ['tableau'], listes: ['etapes', 'points'], texte: ['texte'], code: ['code'] };

  function draw() {
    for (const side of ['avant', 'apres']) {
      const el = $(`.${side} .reply`);
      el.className = `reply ${view === 'preview' ? 'md' : 'src'}`;
      // Contenu généré par build.mjs, jamais par un visiteur.
      el.innerHTML = PARTS[pick].map((p) => `<div class="part">${DEMOS[lang][p][side][view]}</div>`).join(view === 'source' ? '<span class="ln"> </span>' : '');
      el.querySelectorAll('a').forEach((a) => a.removeAttribute('href'));
      $(`.${side} .body`).scrollTop = 0;
    }
    win.dataset.view = view;
    $$('[data-where]').forEach((w) => { w.textContent = view === 'preview' ? 'Claude Code' : ui.file; });
    press('[data-pick]', 'pick', pick);
    press('.bar [data-view]', 'view', view);
  }

  function setTheme(to) {
    win.dataset.theme = to;
    press('[data-theme-to]', 'themeTo', to);
  }
  function setSide(to) { // sur téléphone, une version à la fois
    win.dataset.side = to;
    press('[data-side-to]', 'sideTo', to);
  }

  /* La scène. Le DOM au repos est l'image finale : chaque animation part d'un état antérieur
     et y revient, donc « passer » ou « interrompre » revient à toutes les annuler.
     Seuls transform et opacity bougent (et clip-path pour la frappe). */
  const OUT = 'cubic-bezier(.16,1,.3,1)', INOUT = 'cubic-bezier(.65,0,.35,1)';
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width: 760px)');
  let anims = [], running = false, seen = false;

  // steps : [instant en ms, valeur, courbe vers l'étape suivante]
  function track(el, prop, steps, total) {
    const frames = steps.map(([t, value, easing = 'linear']) => ({ offset: Math.min(t / total, 1), [prop]: value, easing }));
    if (frames[0].offset > 0) frames.unshift({ ...frames[0], offset: 0, easing: 'linear' });
    if (frames.at(-1).offset < 1) frames.push({ ...frames.at(-1), offset: 1 });
    const a = el.animate(frames, { duration: total, fill: 'both' });
    a.pause();
    anims.push(a);
  }
  const label = () => { win.classList.toggle('playing', running); $('[data-play] span').textContent = running ? ui.skip : ui.play; $('[data-play] use').setAttribute('href', running ? '#i-skip' : '#i-again'); };

  function finish() {
    anims.forEach((a) => a.cancel());
    anims = [];
    $$('.fly').forEach((f) => f.remove());
    running = false;
    label();
  }

  // Chaque paragraphe serré quitte la gauche et se range à droite. Rend l'instant de fin et les suivis de défilement.
  function carry(start, gap, total) {
    const work = $('.work').getBoundingClientRect(), box = (el) => el.getBoundingClientRect();
    const from = [...$$('.avant .part')], to = [...$$('.apres .part')];
    const pan = { avant: [[0, 0]], apres: [[0, 0]] }, last = { avant: 0, apres: 0 };
    const rest = { avant: $('.avant .body').scrollTop, apres: $('.apres .body').scrollTop }; // défilement final
    const follow = (side, el, t) => {
      const body = box($(`.${side} .body`)), y = Math.max(last[side], box(el).bottom + rest[side] - body.bottom + 18, 0);
      if (y > last[side]) { pan[side].push([t, last[side], INOUT], [t + 420, y]); last[side] = y; }
      return y;
    };
    to.forEach((part, i) => {
      const t = start + i * gap, src = from[i];
      const yl = follow('avant', src, t - 260), yr = follow('apres', part, t - 60);
      let land = t;
      if (!small.matches) {
        const a = box(src), b = box(part), fly = document.createElement('div');
        fly.className = 'md fly';
        fly.setAttribute('aria-hidden', 'true');
        fly.append(src.cloneNode(true));
        Object.assign(fly.style, { left: `${a.left - work.left}px`, top: `${a.top + rest.avant - work.top - yl}px`, width: `${a.width}px` });
        $('.work').append(fly);
        const go = `translate(${b.left - a.left}px, ${b.top + rest.apres - yr - a.top - rest.avant + yl}px)`;
        track(fly, 'transform', [[t + 120, 'none', INOUT], [t + 620, go]], total);
        track(fly, 'opacity', [[t - 120, 0], [t + 60, 1], [t + 460, 1], [t + 680, 0]], total);
        land = t + 480;
      }
      const table = part.querySelector('table');
      if (table) track(table, 'opacity', [[land, 0], [land + 160, 1]], total);
      let at = land;
      part.querySelectorAll('h2, p, tr, li, pre').forEach((el, n) => {
        track(el, 'opacity', [[at, 0], [at + 260, 1]], total);
        track(el, 'transform', [[at, 'translateY(12px)', OUT], [at + 480, 'none']], total);
        at += Math.max(70 - n * 6, 34);
      });
    });
    return { end: start + (to.length - 1) * gap + 1300, pan, last, rest };
  }
  function rewind(c, total) {
    for (const side of ['avant', 'apres']) {
      if (!c.last[side]) continue;
      track($(`.${side} .flow`), 'transform', [...c.pan[side], [c.end, c.last[side], INOUT], [c.end + 900, c.rest[side]]].map(([t, y, e]) => [t, `translateY(${c.rest[side] - y}px)`, e]), total);
    }
  }

  function scene() {
    finish();
    pick = 'tout'; view = 'preview'; draw(); setSide('apres');
    const phone = small.matches, T = 5900, gap = phone ? 620 : 900;
    const total = T + 700 + 4 * gap + 1300 + 900;
    const rect = (s) => $(s).getBoundingClientRect(), scr = rect('.screen');
    const centre = (s) => { const r = rect(s); return [r.left - scr.left + r.width / 2, r.top - scr.top + r.height / 2]; };
    const [ax, ay] = centre('.dock .app'), [sx, sy] = centre('.send'), w = rect('.win');
    // À la fin, le tableau est visible en entier. Tout est mesuré avant la première animation.
    const body = $('.apres .body');
    body.scrollTop = Math.max(0, $('.apres table').getBoundingClientRect().bottom - body.getBoundingClientRect().bottom + 16);
    const half = rect('.apres').width;
    rewind(carry(T + 760, gap, total), total);
    const at = (x, y) => `translate(${x}px, ${y}px)`;

    // Caméra : la pièce entière, puis on s'approche de l'écran quand VS Code s'ouvre.
    const far = phone ? 'translateY(26px) scale(.86)' : 'translateY(34px) scale(.76)';
    track($('.room'), 'transform', [[1500, far, INOUT], [2900, 'none']], total);
    track($('.off'), 'opacity', [[150, 1], [650, 0]], total);

    // Souris du bureau et pointeur à l'écran bougent ensemble.
    const x0 = scr.width * .62, y0 = scr.height * .62;
    track($('.cursor'), 'transform', [[500, at(x0, y0), INOUT], [1250, at(ax, ay)], [4900, at(ax, ay), INOUT], [5550, at(sx, sy)]], total);
    track($('.cursor'), 'opacity', [[300, 0], [500, 1], [1700, 1], [1900, 0], [4850, 0], [4950, 1], [6100, 1], [6300, 0]], total);
    track($('.mouse'), 'transform', [[500, 'none', INOUT], [1250, at(-34, -8)], [4900, at(-34, -8), INOUT], [5550, 'none']], total);

    // Le clic ouvre la fenêtre depuis l'icône.
    track($('.dock .app'), 'transform', [[1250, 'none'], [1340, 'scale(.82)', OUT], [1600, 'none']], total);
    win.style.transformOrigin = `${ax - (w.left - scr.left)}px ${ay - (w.top - scr.top)}px`;
    track(win, 'transform', [[1340, 'scale(.12)', OUT], [1900, 'none']], total);
    track(win, 'opacity', [[1340, 0], [1480, 1]], total);

    // La réponse serrée, seule au centre.
    const reveal = (el, t, y = 10) => { track(el, 'opacity', [[t, 0], [t + 240, 1]], total); track(el, 'transform', [[t, `translateY(${y}px)`, OUT], [t + 480, 'none']], total); };
    reveal($('.avant .me'), 2100);
    let t = 2550;
    $$('.avant .part').forEach((p, n) => { reveal(p, t, 6); t += 190 - n * 25; });

    // La commande, tapée puis envoyée.
    const n = 15, t0 = 3950, t1 = 4900;
    track($('.hint'), 'opacity', [[t0 - 1, 1], [t0, 0], [5750, 0], [6000, 1]], total);
    const typed = $('.typed');
    track(typed, 'opacity', [[t0 - 1, 0], [t0, 1], [5700, 1], [5760, 0]], total);
    track(typed, 'clipPath', [[t0, 'inset(0 100% 0 0)', `steps(${n})`], [t1, 'inset(0 0% 0 0)']], total);
    $$('.keys i').forEach((k, i) => {
      const f = t0 + i * (t1 - t0) / 6;
      track(k, 'opacity', [[f, 0], [f + 40, 1], [f + 150, 0]], total);
    });
    track($('.send'), 'transform', [[5560, 'none'], [5640, 'scale(.8)', OUT], [5880, 'none']], total);

    // La fenêtre se partage.
    if (phone) {
      track($('.apres'), 'transform', [[T - 150, 'translateX(100%)', OUT], [T + 450, 'none']], total);
      track($('.pill'), 'transform', [[T - 150, 'none', OUT], [T + 450, 'translateX(100%)']], total);
    } else {
      track($('.avant'), 'transform', [[T - 150, `translateX(${half / 2}px)`, INOUT], [T + 400, 'none']], total);
      track($('.apres'), 'transform', [[T - 150, 'translateX(101%)', INOUT], [T + 400, 'none']], total);
    }
    reveal($('.apres .me'), T + 200);
    start();
  }

  function start() {
    running = true;
    label();
    const mine = anims;
    Promise.all(mine.map((a) => a.finished)).then(() => { if (mine === anims) finish(); }, () => { /* interrompue */ });
    if (seen) mine.forEach((a) => a.play());
  }

  // Un choix du visiteur : le même geste, en court.
  function choose() {
    finish();
    draw();
    show();
    if (calm.matches) return;
    const total = 2600;
    if (view === 'preview' && pick !== 'tout') rewind(carry(130, 240, total), total);
    else $$('.apres .part').forEach((p, i) => {
      track(p, 'opacity', [[i * 45, 0], [i * 45 + 220, 1]], total);
      track(p, 'transform', [[i * 45, 'translateY(10px)', OUT], [i * 45 + 420, 'none']], total);
    });
    anims.forEach((a) => a.play());
    const mine = anims;
    Promise.all(mine.map((a) => a.finished)).then(() => { if (mine === anims) finish(); }, () => {});
  }

  // Garde l'écran du PC sous les yeux quand un bouton le change.
  function show() {
    const r = $('.monitor').getBoundingClientRect(), seenPart = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
    if (seenPart < r.height * .7) $('.stage').scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
  }

  // Quinze colonnes de touches ; six d'entre elles s'allument pendant la frappe.
  $('.keys').innerHTML = [[3, 1], [6, 2], [9, 1], [5, 3], [11, 2], [8, 3]].map(([x, y]) => `<i style="left:${x * 100 / 15}%;top:${y * 25}%"></i>`).join('');
  const now = new Date();
  $('.panel time').textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  $$('[data-pick]').forEach((b) => b.addEventListener('click', () => { pick = b.dataset.pick; choose(); }));
  $$('.bar [data-view]').forEach((b) => b.addEventListener('click', () => { view = b.dataset.view; choose(); }));
  $$('[data-side-to]').forEach((b) => b.addEventListener('click', () => { finish(); setSide(b.dataset.sideTo); }));
  $$('[data-theme-to]').forEach((b) => b.addEventListener('click', () => { setTheme(b.dataset.themeTo); save('theme', b.dataset.themeTo); show(); }));
  $('[data-play]').addEventListener('click', () => {
    if (running) return finish();
    if (!calm.matches) scene();
    show();
  });
  calm.addEventListener('change', finish);
  small.addEventListener('change', finish);
  let width = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; finish(); } });
  // Hors de l'écran, la scène attend.
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (running) anims.forEach((a) => (seen ? a.play() : a.pause()));
  }, { threshold: .35 }).observe($('.stage'));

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
    if (running) scene();
    else { draw(); label(); }
  }
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => { setLang(b.dataset.lang); save('lang', lang); }));

  const known = (l) => (l === 'fr' || l === 'en' ? l : null);
  setTheme(load('theme') === 'light' ? 'light' : 'dark');
  setLang(known(new URLSearchParams(location.search).get('lang')) || known(load('lang')) || (/^fr/i.test(navigator.language) ? 'fr' : 'en'));
  setSide('apres');
  if (!calm.matches) scene();
}
