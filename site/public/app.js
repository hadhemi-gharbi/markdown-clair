{
  const $ = (s) => document.querySelector(s), $$ = (s) => document.querySelectorAll(s);
  const win = $('.win');
  let pick = 'bilan', lang = 'fr', ui = UI.fr;

  const press = (sel, key, value) => $$(sel).forEach((b) => b.setAttribute('aria-pressed', b.dataset[key] === value));
  const load = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* stockage indisponible */ } };

  // La page fabriquée par le skill : affichée en entier dans .page, réduite à la largeur de la fenêtre.
  // Rend une promesse : le haut de chaque section, en pixels à l'écran.
  let page, ready;
  function fit() {
    const doc = page?.contentDocument;
    if (!doc?.body) return [];
    const box = $('.view').clientWidth, wide = small.matches ? 400 : 1180, k = box / wide;
    page.style.width = `${wide}px`;
    page.style.height = `${doc.body.offsetHeight}px`;
    page.style.transform = `scale(${k})`;
    $('.page').style.height = `${doc.body.offsetHeight * k}px`;
    const max = $('.page').offsetHeight - $('.view').clientHeight;
    return [...doc.querySelectorAll('section')].map((e) => Math.min(e.offsetTop * k, max));
  }
  function openPage() {
    const url = `pages/${lang}/${pick}.html`;
    $('.open').href = url;
    if (page?.getAttribute('src') === url) return;
    const frame = document.createElement('iframe');
    frame.inert = true; // la fenêtre .view défile, pas la page
    frame.title = ui.asks[pick][2];
    frame.style.width = small.matches ? '400px' : '1180px';
    frame.src = url;
    page = frame;
    ready = new Promise((done) => frame.addEventListener('load', async () => {
      if (page !== frame) return;
      await frame.contentDocument.fonts.ready;
      requestAnimationFrame(() => { if (page === frame) { frame.classList.add('on'); done(fit()); } });
    }));
    $('.page').replaceChildren(frame);
    $('.view').scrollTop = 0;
  }

  function draw() {
    const [ask, request, address, file] = ui.asks[pick];
    for (const side of ['avant', 'apres']) {
      const el = $(`.${side} .reply`);
      el.className = 'reply md';
      el.innerHTML = DEMOS[lang][pick][side]; // contenu généré par build.mjs, jamais par un visiteur
      el.querySelectorAll('a').forEach((a) => a.removeAttribute('href'));
      $(`.${side} .body`).scrollTop = 0;
    }
    $('.avant .me').textContent = ask;
    $('.avant .me').hidden = !ask;
    $('[data-where]').textContent = file || 'Claude Code';
    $$('[data-request]').forEach((e) => { e.textContent = request; });
    $('[data-address]').textContent = address;
    press('[data-pick]', 'pick', pick);
    openPage();
  }

  function setTheme(to) {
    win.dataset.theme = $('.web').dataset.theme = to;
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
  let lead = 0, anims = [], running = false, seen = false;

  // steps : [instant en ms, valeur, courbe vers l'étape suivante]
  function track(el, prop, steps, total) {
    const frames = steps.map(([t, value, easing = 'linear']) => ({ offset: Math.min(Math.max(t + lead, 0) / total, 1), [prop]: value, easing }));
    if (frames[0].offset > 0) frames.unshift({ ...frames[0], offset: 0, easing: 'linear' });
    if (frames.at(-1).offset < 1) frames.push({ ...frames.at(-1), offset: 1 });
    const a = el.animate(frames, { duration: total, fill: 'both' });
    a.pause();
    anims.push(a);
  }
  const label = () => { $('.stage').classList.toggle('playing', running); $('[data-play] span').textContent = running ? ui.skip : ui.play; $('[data-play] use').setAttribute('href', running ? '#i-skip' : '#i-again'); };

  function finish() {
    anims.forEach((a) => a.cancel());
    anims = [];
    running = false;
    label();
  }

  // Fait défiler la page, une section après l'autre, puis revient en haut.
  const PAN = 6400;
  function pan(from, total) {
    const mine = anims;
    ready.then((tops) => {
      if (mine !== anims || !mine.length) return;
      const stops = [...new Set(tops)].slice(0, 4), steps = [[from, 0, INOUT]];
      stops.forEach((y, i) => { const t = from + i * 1350; steps.push([t + 800, y], [t + 1350, y, INOUT]); });
      steps.push([from + stops.length * 1350 + 900, 0]);
      track($('.page'), 'transform', steps.map(([t, y, e]) => [t, `translateY(${-y}px)`, e]), total);
      const a = mine.at(-1);
      a.currentTime = mine[0].currentTime;
      if (mine[0].playState === 'running') a.play();
    });
  }
  // Le visiteur prend la main : la page reste où elle est.
  function grab() {
    if (!anims.length) return;
    const y = -new DOMMatrix(getComputedStyle($('.page')).transform).m42;
    finish();
    $('.view').scrollTop = y;
  }

  function scene() {
    finish();
    draw(); setSide('apres');
    const phone = small.matches, T = 5900;
    const open = 1000, total = open + T + 3100 + PAN;
    lead = open; // tout ce qui suit attend que le portable soit ouvert
    const rect = (s) => $(s).getBoundingClientRect(), scr = rect('.screen');
    const centre = (s) => { const r = rect(s); return [r.left - scr.left + r.width / 2, r.top - scr.top + r.height / 2]; };
    const [ax, ay] = centre('.dock .app'), [sx, sy] = centre('.send'), [nx, ny] = centre('.net'), w = rect('.win'), web = rect('.web');
    const half = rect('.apres').width;
    const at = (x, y) => `translate(${x}px, ${y}px)`;

    // Caméra : le portable fermé, la pièce entière, puis on s'approche de l'écran quand VS Code s'ouvre.
    const far = phone ? 'translateY(26px) scale(.86)' : 'translateY(34px) scale(.76)';
    track($('.room'), 'transform', [[-880, far.replace(/-?\d+px/, phone ? '-190px' : '-150px'), 'cubic-bezier(.4,0,.2,1)'], [-120, far], [1500, far, INOUT], [2900, 'none']], total);
    const lid = (deg) => `perspective(6000px) rotateX(${deg}deg)`;
    track($('.monitor'), 'transform', [[-800, lid(phone ? -108 : -114), 'cubic-bezier(.5,0,.15,1)'], [250, lid(0)]], total);
    track($('.off'), 'opacity', [[120, 1], [520, 0]], total);

    // Le doigt sur le pavé tactile et le pointeur bougent ensemble.
    const x0 = scr.width * .62, y0 = scr.height * .62;
    track($('.cursor'), 'transform', [[500, at(x0, y0), INOUT], [1250, at(ax, ay)], [4900, at(ax, ay), INOUT], [5550, at(sx, sy)]], total);
    track($('.cursor'), 'opacity', [[300, 0], [500, 1], [1700, 1], [1900, 0], [4850, 0], [4950, 1], [6100, 1], [6300, 0]], total);
    const touch = $('.pad i');
    track(touch, 'transform', [[500, at(40, 10), INOUT], [1250, at(-60, -40)], [4900, at(-60, -30), INOUT], [5550, at(70, 40)]], total);
    track(touch, 'opacity', [[350, 0], [500, .9], [1400, .9], [1600, 0], [4850, 0], [4950, .9], [5700, .9], [5900, 0]], total);

    // Le clic ouvre la fenêtre depuis l'icône.
    track($('.dock .app'), 'transform', [[1250, 'none'], [1340, 'scale(.82)', OUT], [1600, 'none']], total);
    win.style.transformOrigin = `${ax - (w.left - scr.left)}px ${ay - (w.top - scr.top)}px`;
    track(win, 'transform', [[1340, 'scale(.12)', OUT], [1900, 'none']], total);
    track(win, 'opacity', [[1340, 0], [1480, 1]], total);

    // La réponse serrée, seule au centre.
    const reveal = (el, t, y = 10) => { track(el, 'opacity', [[t, 0], [t + 240, 1]], total); track(el, 'transform', [[t, `translateY(${y}px)`, OUT], [t + 480, 'none']], total); };
    reveal($('.avant .me'), 2100);
    let t = 2550;
    $$('.avant .reply > *').forEach((p) => { reveal(p, t, 6); t += 190; });

    // La commande, tapée puis envoyée.
    const n = 30, t0 = 3950, t1 = 4900;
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
    reveal($('.apres .reply'), T + 800);

    // La page s'ouvre dans le navigateur, depuis son icône, puis défile.
    const b = T + 1500, pageWin = $('.web');
    track($('.net'), 'transform', [[b - 90, 'none'], [b, 'scale(.82)', OUT], [b + 260, 'none']], total);
    pageWin.style.transformOrigin = `${nx - (web.left - scr.left)}px ${ny - (web.top - scr.top)}px`;
    track(pageWin, 'transform', [[b, 'scale(.08)', OUT], [b + 700, 'none']], total);
    track(pageWin, 'opacity', [[b, 0], [b + 160, 1]], total);
    pan(b + 1600, total);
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
    lead = 0;
    draw();
    show();
    if (calm.matches) return;
    const total = 1300 + PAN;
    const rise = (el, t) => { track(el, 'opacity', [[t, 0], [t + 220, 1]], total); track(el, 'transform', [[t, 'translateY(10px)', OUT], [t + 420, 'none']], total); };
    [...$$('.avant .me, .avant .reply > *')].forEach((el, i) => rise(el, i * 45));
    rise($('.apres .me'), 60);
    rise($('.apres .reply'), 160);
    track($('.web'), 'transform', [[0, 'translateY(26px) scale(.97)', OUT], [620, 'none']], total);
    pan(1200, total);
    anims.forEach((a) => a.play());
    const mine = anims;
    Promise.all(mine.map((a) => a.finished)).then(() => { if (mine === anims) finish(); }, () => {});
  }

  // Garde l'écran du PC sous les yeux quand un bouton le change.
  function show() {
    const r = $('.monitor').getBoundingClientRect(), seenPart = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
    if (seenPart < r.height * .7) $('.stage').scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
  }

  // Le clavier : cinq rangées, des touches plus larges sur les bords ; six touches s'allument pendant la frappe.
  const lit = ['1-4', '2-2', '1-9', '3-5', '2-8', '1-7'];
  $('.keys').innerHTML = [[...Array(13).fill(1), 2], [1.5, ...Array(12).fill(1), 1.5], [1.8, ...Array(11).fill(1), 2.2], [2.4, ...Array(10).fill(1), 2.6], [1.3, 1.3, 1.3, 6.2, 1.3, 1.2, 1.2, 1.2]]
    .map((row, r) => `<div>${row.map((w, c) => `<b style="flex:${w}">${lit.includes(`${r}-${c}`) ? '<i></i>' : ''}</b>`).join('')}</div>`).join('');
  const now = new Date();
  $('.panel time').textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  $$('[data-pick]').forEach((b) => b.addEventListener('click', () => { pick = b.dataset.pick; choose(); }));
  $$('[data-side-to]').forEach((b) => b.addEventListener('click', () => { finish(); setSide(b.dataset.sideTo); }));
  $$('[data-theme-to]').forEach((b) => b.addEventListener('click', () => { setTheme(b.dataset.themeTo); save('theme', b.dataset.themeTo); show(); }));
  $('[data-play]').addEventListener('click', () => {
    if (running) return finish();
    if (!calm.matches) scene();
    show();
  });
  calm.addEventListener('change', finish);
  small.addEventListener('change', () => { finish(); fit(); });
  let width = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; finish(); fit(); } });
  ['wheel', 'pointerdown', 'keydown'].forEach((e) => $('.view').addEventListener(e, grab, { passive: true }));
  // Hors de l'écran, la scène attend.
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (running) anims.forEach((a) => (seen ? a.play() : a.pause()));
  }, { threshold: .35 }).observe($('.stage'));

  // Le message s'affiche à côté du bouton cliqué ; ses textes viennent de lang.js.
  const say = (t, near) => { near.closest('.side').querySelector('.msg').innerHTML = t; };

  $$('[data-download]').forEach((b) => b.addEventListener('click', () => say(ui.ready, b)));
  $$('[data-line]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.previousElementSibling.textContent); say(ui.lineCopied, b); }
    catch { say(ui.lineBlocked, b); }
  }));
  // Le lien affiché après un téléchargement ouvre la partie « zip ».
  document.addEventListener('click', (e) => { if (e.target.closest('a[href="#zip"]')) $('#zip').open = true; });

  // Langue : ?lang=en, puis le dernier choix, puis la langue du navigateur.
  const PAGE_FR = {};
  $$('[data-t]').forEach((el) => { PAGE_FR[el.dataset.t] = el.innerHTML; });
  $$('[data-label]').forEach((el) => { PAGE_FR[el.dataset.label] = el.getAttribute('aria-label'); });
  function setLang(to) {
    lang = to; ui = UI[to];
    const text = to === 'fr' ? PAGE_FR : PAGE_EN;
    document.documentElement.lang = to;
    document.title = ui.title;
    $('meta[name=description]').content = ui.description;
    $$('[data-t]').forEach((el) => { el.innerHTML = text[el.dataset.t]; }); // textes du site, jamais d'un visiteur
    $$('[data-label]').forEach((el) => el.setAttribute('aria-label', text[el.dataset.label]));
    $$('.install .msg').forEach((m) => { m.textContent = ''; });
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
