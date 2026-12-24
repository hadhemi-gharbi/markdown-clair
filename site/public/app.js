{
  const $ = (s) => document.querySelector(s), $$ = (s) => document.querySelectorAll(s);
  const stage = $('.stage'), sheet = $('.sheet'), cut = $('.cut'), log = $('.log'), win = $('.win'), typed = $('.typed');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, view = 'preview', run = 0, done = false, lang = 'fr', ui = UI.fr, demos = DEMOS.fr;

  const press = (sel, key, value) => $$(sel).forEach((b) => b.setAttribute('aria-pressed', b.dataset[key] === String(value)));

  // Une version au repos retire l'autre du flux, pour que la hauteur soit juste.
  function rest(p) {
    stage.dataset.rest = p <= 0 ? 'avant' : p >= 100 ? 'apres' : '';
    stage.classList.remove('run', 'snap');
  }
  function setCut(p, mode) {
    p = Math.max(0, Math.min(100, p));
    const from = parseFloat(getComputedStyle(stage).getPropertyValue('--cut')) || 0;
    stage.dataset.rest = '';
    stage.classList.toggle('run', mode === 'run');
    stage.classList.toggle('snap', mode === 'snap');
    stage.style.setProperty('--cut', p + '%');
    cut.setAttribute('aria-valuenow', Math.round(p));
    press('[data-side]', 'side', p >= 50 ? 'apres' : 'avant');
    $('[data-count]').textContent = demos[current].talk ? '' : (p >= 50 ? demos[current].newLines : demos[current].lines) + ' ' + ui.lines;
    if (!mode || calm.matches || Math.abs(from - p) < .1) rest(p);
  }
  stage.addEventListener('transitionend', (e) => { if (e.propertyName === '--cut') rest(+cut.getAttribute('aria-valuenow')); });

  function draw() {
    const d = demos[current];
    win.classList.toggle('talk', !!d.talk);
    for (const side of ['avant', 'apres']) {
      const el = $('.layer.' + side);
      if (d.talk) { drawTalk(el, d, side); continue; }
      el.className = `layer ${side} ${view === 'preview' ? 'md' : 'src'}`;
      el.innerHTML = d[side][view]; // contenu généré par build.mjs, jamais par un visiteur
    }
    sheet.querySelectorAll('a').forEach((a) => a.removeAttribute('href'));
    $$('[data-file]').forEach((f) => { f.textContent = d.file; });
    $$('[data-name]').forEach((n) => { n.textContent = demos[n.dataset.name].file; });
    press('[data-demo]', 'demo', current);
    press('[data-view]', 'view', view);
    sheet.scrollTop = 0;
  }

  // La réponse elle-même est comparée : même question, deux mises en forme.
  function drawTalk(el, d, side) {
    el.className = `layer ${side} turn`;
    el.replaceChildren();
    add('me', d.prompt, '', el);
    if (side === 'apres') add('step', ui.skill, '', el);
    add('step', ui.checked, '', el);
    const reply = add('step say panel', '', '', el);
    reply.innerHTML = d[side].preview; // contenu généré par build.mjs, jamais par un visiteur
  }

  function add(cls, text, small, to = log) {
    const el = document.createElement('div');
    el.className = cls;
    el.textContent = text;
    if (small) { const s = document.createElement('small'); s.textContent = small; el.append(s); }
    to.append(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  function finish() { // état final, sans animation
    const d = demos[current];
    run++; done = true;
    log.replaceChildren(); typed.textContent = ''; typed.classList.remove('on');
    stage.dataset.phase = 'done';
    if (d.talk) return;
    add('me', d.prompt);
    add('step', ui.skill);
    add('step', `${ui.read} ${d.file}`, `${d.lines} ${ui.lines}`);
    add('step', `${ui.edit} ${d.file}`, `${d.newLines} ${ui.lines}`);
    add('step say', d.reply);
  }

  async function play() {
    const d = demos[current], id = ++run;
    done = false;
    stage.dataset.phase = d.talk ? 'ask' : 'done';
    const wait = (ms) => new Promise((ok, stop) => setTimeout(() => (id === run ? ok() : stop(id)), ms));
    log.replaceChildren(); typed.textContent = '';
    sheet.scrollTop = 0;
    if (calm.matches) { finish(); setCut(100); return; }
    setCut(0);
    try {
      typed.classList.add('on');
      await wait(500);
      for (const c of d.prompt) { typed.textContent += c; await wait(26); }
      await wait(320);
      typed.textContent = ''; typed.classList.remove('on');
      if (d.talk) {
        stage.dataset.phase = 'wait';
        await wait(900);
        stage.dataset.phase = 'done';
        await wait(1700);
        setCut(100, 'run');
        done = true;
        return;
      }
      add('me', d.prompt);
      let w = add('step wait', ui.think);
      await wait(650); w.remove();
      add('step', ui.skill);
      await wait(420);
      add('step', `${ui.read} ${d.file}`, `${d.lines} ${ui.lines}`);
      w = add('step wait', ui.format);
      await wait(750); w.remove();
      add('step', `${ui.edit} ${d.file}`, `${d.newLines} ${ui.lines}`);
      setCut(100, 'run');
      await wait(1150);
      add('step say', d.reply);
      done = true;
    } catch (e) { if (typeof e !== 'number') throw e; }
  }

  // Une action du visiteur termine la scène en cours au lieu de la combattre.
  const settle = () => { if (!done) finish(); };

  $$('[data-demo]').forEach((b) => b.addEventListener('click', () => { current = +b.dataset.demo; if (demos[current].talk) view = 'preview'; draw(); play(); }));
  $$('.tabs [data-view]').forEach((b) => b.addEventListener('click', () => { view = b.dataset.view; draw(); }));
  $$('[data-side]').forEach((b) => b.addEventListener('click', () => { settle(); sheet.scrollTop = 0; setCut(b.dataset.side === 'apres' ? 100 : 0, 'snap'); }));
  $('.send').addEventListener('click', play);

  const at = (e) => { const r = stage.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
  cut.addEventListener('pointerdown', (e) => { settle(); cut.setPointerCapture(e.pointerId); });
  cut.addEventListener('pointermove', (e) => { if (cut.hasPointerCapture(e.pointerId)) setCut(at(e)); });
  cut.addEventListener('pointerup', (e) => { const p = at(e); if (p < 6) setCut(0, 'snap'); if (p > 94) setCut(100, 'snap'); });
  cut.addEventListener('keydown', (e) => {
    const now = +cut.getAttribute('aria-valuenow');
    const to = { ArrowLeft: now - 10, ArrowDown: now - 10, ArrowRight: now + 10, ArrowUp: now + 10, Home: 0, End: 100 }[e.key];
    if (to === undefined) return;
    e.preventDefault(); settle(); setCut(to);
  });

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
    lang = to; ui = UI[to]; demos = DEMOS[to];
    const page = to === 'fr' ? PAGE_FR : PAGE_EN;
    document.documentElement.lang = to;
    document.title = ui.title;
    $('meta[name=description]').content = ui.description;
    $$('[data-t]').forEach((el) => { el.innerHTML = page[el.dataset.t]; }); // textes du site, jamais d'un visiteur
    $$('[data-label]').forEach((el) => el.setAttribute('aria-label', page[el.dataset.label]));
    typed.dataset.ask = ui.ask;
    say('');
    press('[data-lang]', 'lang', to);
    draw();
  }
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    const part = done ? +cut.getAttribute('aria-valuenow') : 100;
    setLang(b.dataset.lang);
    finish();
    setCut(part);
    try { localStorage.setItem('lang', lang); } catch { /* stockage indisponible */ }
  }));
  const known = (l) => (l === 'fr' || l === 'en' ? l : null);
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch { /* stockage indisponible */ }
  setLang(known(new URLSearchParams(location.search).get('lang')) || known(saved) || (/^fr/i.test(navigator.language) ? 'fr' : 'en'));

  setCut(0); play();
}
