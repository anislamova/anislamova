/* ============================================================
   Designer Islamova · Етап 1 (v2) · логіка
   Модулі (кожен окремо, щоб анімації не конфліктували):
   i18n · theme · nav · loader · progress (ScrollTrigger) · scene (hero+навички) · works (картки) · pills (контакти) · form
   ============================================================ */
(function () {
  'use strict';
  var S = window.SITE, root = document.documentElement, CFG = S.cfg;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function sstep(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function sstore(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function tr(s) { var D = window.SITE_EN; return (lang === 'en' && D && Object.prototype.hasOwnProperty.call(D, s)) ? D[s] : s; }
  function esc(s) { return tr(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  /* ---------------- i18n ---------------- */
  var LANGS = { uk: 'ua', en: 'en' }, lang = store('lang');
  if (!LANGS[lang]) lang = (navigator.language || '').toLowerCase().indexOf('en') === 0 ? 'en' : 'uk';
  function get(path) {
    var o = S[LANGS[lang]], p = path.split('.');
    for (var i = 0; i < p.length; i++) { if (o == null) return ''; o = o[p[i]]; }
    return o == null ? '' : o;
  }
  var MQM = matchMedia('(max-width:760px)'), curIdx = 0;
  function applyLang() {
    root.lang = lang;
    $$('#othGrid b[data-ot]').forEach(function (n) { n.textContent = tr(n.getAttribute('data-ot')); });
    $$('[data-t]').forEach(function (n) {
      var tp = n.getAttribute('data-t'), v = get(tp); if (typeof v !== 'string') return;
      if (MQM.matches) { var vm = get(tp + 'M'); if (typeof vm === 'string' && vm) v = vm; } /* мобільний варіант тексту: ключ + «M» */
      if (v.indexOf('*') > -1) n.innerHTML = esc(v).replace(/\*(.+?)\*/g, '<em>$1</em>'); /* *слово* = рукописний акцент */
      else n.textContent = v;
    });
    $$('[data-t-aria]').forEach(function (n) { n.setAttribute('aria-label', get(n.getAttribute('data-t-aria'))); });
    $$('[data-t-alt]').forEach(function (n) { n.setAttribute('alt', get(n.getAttribute('data-t-alt'))); });
    $$('[data-lang]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-lang') === lang); });
    document.title = get('meta.title');
    $('#ctMail').textContent = CFG.email; $('#ctMail').href = 'mailto:' + CFG.email;
    $('#ctTg').textContent = '@' + CFG.telegram; $('#ctTg').href = 'https://t.me/' + CFG.telegram;
    $('#ctIg').textContent = CFG.instagram; $('#ctIg').href = 'https://instagram.com/' + CFG.instagram;
    $('#status').textContent = ''; $('#status').className = 'status';
    $('#wNum').textContent = pad(curIdx + 1);
  }
  $$('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { lang = b.getAttribute('data-lang'); store('lang', lang); applyLang(); }); });

  /* ---------------- theme ---------------- */
  $('#themeBtn').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.classList.add('theming'); root.setAttribute('data-theme', next); store('theme', next);
    setTimeout(function () { root.classList.remove('theming'); }, 800);
  });

  /* ---------------- build DOM з контенту ---------------- */
  var N = S.projects.length, SKC = ['pink', 'green', 'cream'];
  var INK = '#1E1B16';
  var ICON = [
    '<polygon points="12,2 14.6,9 22,9.3 16.2,13.9 18.2,21 12,17 5.8,21 7.8,13.9 2,9.3 9.4,9" fill="#fff"/>',
    '<rect x="5" y="3" width="14" height="18" fill="#fff"/><rect x="5" y="3" width="4" height="18" fill="' + INK + '"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="12" y1="12" x2="16" y2="12"/>',
    '<polygon points="12,4.5 19.5,12 12,19.5 4.5,12" fill="#fff"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/>',
    '<rect x="3" y="4" width="18" height="16" fill="#fff"/><line x1="3" y1="9" x2="21" y2="9"/><rect x="6" y="12" width="6" height="5" fill="#C5E077"/>',
    '<rect x="3" y="3" width="8" height="8" fill="#fff"/><rect x="13" y="3" width="8" height="8" fill="' + INK + '"/><rect x="3" y="13" width="8" height="8" fill="' + INK + '"/><polygon points="17,12 22,17 17,22 12,17" fill="#fff"/>',
    '<polygon points="3,4 21,4 21,16 12,16 7,21 7,16 3,16" fill="#fff"/><line x1="7" y1="9" x2="17" y2="9"/><line x1="7" y1="12" x2="13" y2="12"/>',
    '<rect x="3" y="13" width="4" height="8" fill="#fff"/><rect x="10" y="8" width="4" height="13" fill="#fff"/><rect x="17" y="3" width="4" height="18" fill="#fff"/>',
    '<rect x="3" y="4" width="18" height="16" fill="#fff"/><polygon points="3,20 9,11 13,16 16,13 21,20" fill="#F099B9"/><rect x="14.2" y="6.7" width="3.6" height="3.6" fill="#F9F6E5"/>',
    '<rect x="3" y="4" width="18" height="16" fill="#fff"/><polygon points="10,8 10,16 16,12" fill="' + INK + '"/>',
    '<rect x="3" y="3" width="18" height="18" fill="#fff"/><polyline points="7.5,12.5 11,16 16.5,8.5"/>'
  ];
  var dLis = [], dList = $('#drumList');
  S.ua.skills.items.forEach(function (_, i) {
    var li = el('li'), ic = li.appendChild(el('span', 'ic')), nm = li.appendChild(el('span', 'nm'));
    ic.style.setProperty('--c', 'var(--' + SKC[i % SKC.length] + ')');
    ic.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="miter" stroke-linecap="square" aria-hidden="true">' + (ICON[i] || ICON[0]) + '</svg>';
    nm.setAttribute('data-t', 'skills.items.' + i); dList.appendChild(li); dLis.push(li);
  });
  S.ua.about.facts.forEach(function (_, i) { var li = el('li'); li.setAttribute('data-t', 'about.facts.' + i); $('#facts').appendChild(li); });
  S.ua.exp.items.forEach(function (it, i) {
    var li = el('li'), w = li.appendChild(el('span', 'when')), b = li.appendChild(el('div', 'what')), s = b.appendChild(el('span')), sm;
    w.setAttribute('data-t', 'exp.items.' + i + '.when'); s.setAttribute('data-t', 'exp.items.' + i + '.what');
    if (it.note) { sm = b.appendChild(el('small')); sm.setAttribute('data-t', 'exp.items.' + i + '.note'); }
    $('#exp').appendChild(li);
  });
  var deck = $('#deck'), cards = [];
  S.projects.forEach(function (p, i) {
    var c = el('article', 'pc ' + p.color), im = c.appendChild(el('div', 'im')), img = im.appendChild(el('img'));
    var list = p.imgs && p.imgs.length ? p.imgs : [p.img];
    img.src = list[0]; img.loading = i < 2 ? 'eager' : 'lazy'; img.decoding = 'async'; img.style.objectPosition = p.pos; img.setAttribute('data-t-alt', 'projects.' + i + '.title');
    if (list.length > 1) {
      var extra = [img];
      list.slice(1).forEach(function (u) { var m = im.appendChild(el('img', 'off')); m.src = u; m.loading = 'lazy'; m.decoding = 'async'; m.style.objectPosition = p.pos; m.alt = ''; extra.push(m); });
      var k = 0; setInterval(function () { if (document.hidden) return; extra[k].classList.add('off'); k = (k + 1) % extra.length; extra[k].classList.remove('off'); }, 2800);
    }
    var tx = c.appendChild(el('div', 'tx'));
    var h = tx.appendChild(el('h3')); h.setAttribute('data-t', 'projects.' + i + '.title');
    var pp = tx.appendChild(el('p')); pp.setAttribute('data-t', 'projects.' + i + '.text');
    var bt = tx.appendChild(el('a', 'btn')); bt.href = '#case-' + p.slug; bt.setAttribute('data-open', p.slug);
    bt.appendChild(el('span')).setAttribute('data-t', 'works.open');
    c.setAttribute('data-i', i); deck.appendChild(c); cards.push(c);
  });
  $('#wTot').textContent = pad(N);
  var oth = $('#othGrid'), OT = S.others || [], slots = Math.max(4, OT.length);
  for (var oi = 0; oi < slots; oi++) {
    var oc = el('div', 'oc'), od = OT[oi];
    if (od) {
      if (od.slug) { oc = el('a', 'oc full'); oc.href = '#case-' + od.slug; } else if (od.href) { oc = el('a', 'oc full ext'); oc.href = od.href; oc.target = '_blank'; oc.rel = 'noopener'; } else oc.className = 'oc full';
      if (od.img) oc.appendChild(el('img')).src = od.img;
      if (od.video) { var ov = el('video'); ov.muted = true; ov.loop = true; ov.playsInline = true; ov.setAttribute('muted', ''); ov.setAttribute('playsinline', ''); ov.preload = 'metadata'; ov.src = od.video; ov.poster = od.img || ''; oc.appendChild(ov); (function (v) { v.addEventListener('loadeddata', function () { v.play().catch(function () {}); }); })(ov); }
      if (od.title) { var ob = oc.appendChild(el('b', null, esc(od.title))); ob.setAttribute('data-ot', od.title); }
    }
    oth.appendChild(oc);
  }

  applyLang(); if (MQM.addEventListener) MQM.addEventListener("change", applyLang); else MQM.addListener(applyLang);

  /* ---------------- nav ---------------- */
  var links = $('#links'), burger = $('#burger');
  function closeMenu() { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function (e) { e.stopPropagation(); var o = !links.classList.contains('open'); links.classList.toggle('open', o); burger.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  document.addEventListener('click', function (e) { if (!links.contains(e.target)) closeMenu(); });
  links.addEventListener('click', closeMenu);
  $('#logo').addEventListener('click', function (e) {
    e.preventDefault(); closeMenu();
    if (document.body.classList.contains('case-open') || /^#case-/.test(location.hash)) { savedY = 0; location.hash = 'top'; route(); toTop(); }
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  $('#skCta').addEventListener('click', function (e) { e.preventDefault(); $('#exp-sec').scrollIntoView({ behavior: 'smooth' }); });
  var navSecs = ['works', 'about', 'contact'].map(function (id) { return { id: id, el: document.getElementById(id), a: $('[data-nav=' + id + ']') }; });
  function navActive() {
    var cur = '', y = innerHeight * .45;
    navSecs.forEach(function (s) { if (s.el.getBoundingClientRect().top <= y) cur = s.id; });
    navSecs.forEach(function (s) { s.a.classList.toggle('on', s.id === cur); });
  }

  /* ---------------- прогрес скролу: GSAP ScrollTrigger, якщо завантажився, інакше рахуємо самі ---------------- */
  var hasST = false; /* ScrollTrigger свідомо вимкнено: його кешовані позиції "їхали" після завантаження шрифтів і картинок; рахуємо прогрес самі, від реального положення секції */
  if (hasST) gsap.registerPlugin(ScrollTrigger);
  function Prog(elm) {
    var o = { p: 0, st: null };
    if (hasST) o.st = ScrollTrigger.create({ trigger: elm, start: 'top top', end: 'bottom bottom', onUpdate: function (s) { o.p = s.progress; }, onRefresh: function (s) { o.p = s.progress; } });
    o.read = function () {
      if (!o.st) { var r = elm.getBoundingClientRect(), h = r.height - innerHeight; o.p = h > 0 ? clamp(-r.top / h, 0, 1) : 0; }
      return o.p;
    };
    return o;
  }

  /* ---------------- loader: реальний прогрес = шрифт + зображення hero ---------------- */
  var loader = $('#loader'), ldBar = $('#ldBar'), ldPct = $('#ldPct');
  var repeat = !!sstore('seen'), total = 0, doneN = 0, shownP = 0, done = false, t0 = performance.now();
  function job(p) { total++; var f = function () { doneN++; }; p.then(f, f); }
  function imgJob(src) { return new Promise(function (res) { var i = new Image(); i.onload = i.onerror = res; i.src = src; }); }
  ['img/cat1.webp', 'img/cat2.webp', 'img/arrow.webp', 'img/me.webp'].forEach(function (u) { job(imgJob(u)); });
  if (document.fonts && document.fonts.load) {
    job(Promise.race([Promise.all([document.fonts.load('italic 500 1em "Playfair Display"', 'Designer'), document.fonts.load('italic 500 1em "Playfair Display"', 'Мої'), document.fonts.load('500 1em "Playfair Display"', 'Figma'), document.fonts.load('500 1em "Playfair Display"', 'працювати')]), new Promise(function (r) { setTimeout(r, 3500); })]));
  }
  function setPct(p) { ldBar.style.width = p + '%'; ldPct.textContent = Math.round(p) + '%'; }
  function finish() {
    if (done) return; done = true; setPct(100); sstore('seen', '1');
    setTimeout(function () { loader.classList.add('off'); document.body.classList.add('in'); }, repeat ? 40 : 260);
  }
  (function ldTick() {
    if (done) return;
    var el_ = performance.now() - t0, real = total ? doneN / total * 100 : 100, minT = repeat ? 250 : 1100, cap = Math.min(real, el_ / minT * 100);
    if (el_ > 6000) cap = 100;
    shownP += (cap - shownP) * .14; if (cap - shownP < .4) shownP = cap;
    setPct(shownP);
    if (shownP >= 100) finish(); else requestAnimationFrame(ldTick);
  })();

  /* ---------------- сцена: hero + навички ---------------- */
  var scene = $('#scene'), heroEl = $('#hero'), skTitle = $('.sk-h'), skCta = $('#skCta'), drum = $('#drum'), g1 = $('#g1'), g2 = $('#g2');
  var stageEl = $('.stage', scene), scProg = Prog(scene), dp = 0, DN = dLis.length;
  function renderDrum(q) { /* q: 0..1 -> позиція барабана, зв'язана зі скролом */
    var pos = q * (DN - 1), RH = drum.clientWidth < 420 ? 56 : 66, sm = drum.clientWidth < 420 ? 3 : 9;
    dp += (pos - dp) * .22; if (Math.abs(pos - dp) < .002) dp = pos;
    drum.style.setProperty('--rh', RH + 'px');
    for (var i = 0; i < DN; i++) {
      var d = i - dp, ad = Math.abs(d), y = d * RH, x = d * d * sm, s = 1 + .06 * Math.max(0, 1 - ad), o = Math.max(0, 1 - ad * .24), b = Math.min(3.4, ad * .85), li = dLis[i];
      li.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ')';
      li.style.opacity = o.toFixed(3); li.style.filter = b > .15 ? 'blur(' + b.toFixed(2) + 'px)' : 'none';
    }
  }
  function renderScene(p) {
    var out = sstep(.04, .17, p);
    stageEl.style.setProperty('--pp', (1 - sstep(.05, .2, p)).toFixed(3));
    heroEl.style.opacity = 1 - out; heroEl.style.transform = 'translate3d(0,' + (-out * 80) + 'px,0) scale(' + (1 + out * .1) + ')';
    heroEl.style.filter = out > .02 ? 'blur(' + (out * 10).toFixed(1) + 'px)' : 'none'; heroEl.style.visibility = out >= 1 ? 'hidden' : 'visible';
    /* легкий градієнт змінюється зі скролом */
    g1.style.opacity = (sstep(.05, .4, p) * (1 - sstep(.62, .95, p) * .5)).toFixed(3); g2.style.opacity = sstep(.4, .85, p).toFixed(3);
    var t = sstep(.14, .24, p); skTitle.style.opacity = t; skTitle.style.transform = 'translate3d(0,' + ((1 - t) * 30) + 'px,0)';
    drum.style.opacity = sstep(.15, .25, p);
    renderDrum(clamp((p - .22) / (.8 - .22), 0, 1));
    var c = sstep(.82, .9, p); skCta.style.opacity = c; skCta.style.transform = 'translate3d(0,' + ((1 - c) * 30) + 'px,0)'; skCta.classList.toggle('act', c > .6);
  }

  /* ---------------- роботи: картки змінюються при скролі ---------------- */
  var works = $('#works'), wProg = Prog(works), ca = 0, wVis = false, wNum = $('#wNum');
  function sizeWorks() {
    var k = 1 + (N - 1) * .95, svh = window.CSS && CSS.supports && CSS.supports('height', '1svh');
    works.style.height = 'calc(' + (svh ? '100svh' : '100vh') + ' * ' + k + ')';
  }
  sizeWorks();
  function renderWorks(p, dt) {
    var a = clamp((p - .1) / .8, 0, 1) * (N - 1), prev = ca; /* коротка пауза на першій і останній картці, щоб їх можна було розгледіти й відкрити */ ca += (a - ca) * (1 - Math.exp(-dt * 9)); if (Math.abs(a - ca) < .0008) ca = a;
    var v = (ca - prev) / Math.max(dt, .001) * .1, av = Math.min(Math.abs(v), 1), dw = deck.clientWidth, step = Math.min(dw * .8, 900);
    cards.forEach(function (c, i) {
      var d = i - ca, ad = Math.abs(d);
      if (ad > 2.3) { c.style.visibility = 'hidden'; return; }
      var x = d * step, ry = clamp(-d * 34, -58, 58), z = -Math.min(ad, 2) * 230, sc = 1 - Math.min(ad, 1.6) * .12, stretch = 1 + av * .1,
          bl = Math.min(ad, 1) * 9 + av * 5, op = 1 - Math.min(ad, 1) * .5;
      c.style.visibility = 'visible'; c.style.zIndex = 100 - Math.round(ad * 10);
      c.style.opacity = op.toFixed(3);
      c.style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(1) + 'px,0,' + z.toFixed(0) + 'px) rotateY(' + ry.toFixed(1) + 'deg) scale(' + (sc * stretch).toFixed(4) + ',' + sc.toFixed(4) + ')';
      c.style.filter = bl > .35 ? 'blur(' + bl.toFixed(1) + 'px)' : 'none';
      c.classList.toggle('cur', ad < .35);
    });
    var idx = clamp(Math.round(ca), 0, N - 1); if (idx !== curIdx) { curIdx = idx; wNum.textContent = pad(idx + 1); }
  }
  function goProject(i) {
    i = clamp(i, 0, N - 1);
    window.scrollTo({ top: cardY(i), behavior: 'smooth' });
  }
  /* положення скролу, на якому картка i стоїть рівно по центру (узгоджено з renderWorks: пауза 10% на початку й в кінці) */
  function cardY(i) {
    var top = works.getBoundingClientRect().top + scrollY;
    return top + (.1 + .8 * i / (N - 1)) * (works.offsetHeight - innerHeight);
  }
  /* «магніт»: коли скрол зупинився між картками, акуратно доїжджаємо до найближчої, щоб картка не лишалась розмитою */
  var snapT = null, touching = false;
  addEventListener('touchstart', function () { touching = true; clearTimeout(snapT); }, { passive: true });
  addEventListener('touchend', function () { touching = false; armSnap(); }, { passive: true });
  addEventListener('touchcancel', function () { touching = false; armSnap(); }, { passive: true });
  function armSnap() {
    clearTimeout(snapT);
    snapT = setTimeout(function () {
      if (touching || document.body.classList.contains('case-open')) return;
      var r = works.getBoundingClientRect(), range = works.offsetHeight - innerHeight; if (range <= 0) return;
      var pr = -r.top / range; if (pr < .1 || pr > .9) return; /* поза «між картками» не чіпаємо */
      var i = clamp(Math.round((pr - .1) / .8 * (N - 1)), 0, N - 1), y = cardY(i);
      if (Math.abs(y - scrollY) > 3) window.scrollTo({ top: y, behavior: 'smooth' });
    }, 220);
  }
  addEventListener('scroll', armSnap, { passive: true });
  $('#wPrev').addEventListener('click', function () { goProject(curIdx - 1); });
  $('#wNext').addEventListener('click', function () { goProject(curIdx + 1); });
  
  deck.addEventListener('click', function (e) {
    var c = e.target.closest('.pc'); if (!c) return; var i = +c.getAttribute('data-i');
    if (e.target.closest('[data-open]')) return; /* перехід по #case-slug обробляє роутер нижче */
    if (!c.classList.contains('cur')) goProject(i);
  });
  document.addEventListener('keydown', function (e) {
    if (!wVis || /INPUT|TEXTAREA/.test((e.target.tagName || ''))) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); goProject(curIdx + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); goProject(curIdx - 1); }
  });

  /* ---------------- контакти: форма ---------------- */
  var form = $('#form'), status = $('#status');
  function say(cls, key) { status.className = 'status ' + cls; status.textContent = get(key); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(form);
    if (!String(fd.get('name')).trim() || !String(fd.get('contact')).trim() || !String(fd.get('task')).trim()) { say('err', 'contact.form.required'); return; }
    if (!CFG.formEndpoint) { say('test', 'contact.form.test'); return; }
    fetch(CFG.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: fd })
      .then(function (r) { if (!r.ok) throw 0; form.reset(); say('ok', 'contact.form.ok'); }).catch(function () { say('err', 'contact.form.fail'); });
  });

  /* ---------------- головний цикл ---------------- */
  var last = performance.now(), navT = 0, lastY = -1, idle = 0;
  function frame(now) {
    var dt = Math.min(.1, (now - last) / 1000); last = now;
    var vh = innerHeight, r1 = scene.getBoundingClientRect(), r2 = works.getBoundingClientRect();
    if (r1.bottom > -50 && r1.top < vh + 50) renderScene(scProg.read());
    wVis = r2.bottom > 0 && r2.top < vh; if (wVis) renderWorks(wProg.read(), dt);
    if (inCase) renderShow(dt);
    if (now - navT > 120) { navT = now; navActive(); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  addEventListener('resize', function () { sizeWorks(); if (hasST) ScrollTrigger.refresh(); });
  addEventListener('load', function () { if (hasST) ScrollTrigger.refresh(); });


  /* ---------------- сторінки кейсів: #case-slug ---------------- */
  var caseView = $('#caseView'), savedY = 0, inCase = false, CASES = S.cases || {};
  function attr(s) { return esc(String(s)).replace(/"/g, '&quot;'); }
  function figHTML(f) { return '<figure class="cv-fig' + (f.mh ? ' mh' : '') + (f.fit === 'contain' ? ' ct' : '') + '"><img src="' + attr(f.src) + '" alt="' + attr(f.alt || '') + '"' + (f.bg ? ' style="background:' + attr(f.bg) + '"' : '') + ' loading="lazy" decoding="async">' + (f.cap ? '<figcaption>' + esc(f.cap) + '</figcaption>' : '') + '</figure>'; }
  function figsHTML(a, b) { var n = a.length, cls = n === 1 ? 'one' : n === 2 ? 'two' : n === 3 ? 'three' : ''; if (b && b.cols === 2) cls = 'two'; if (b && b.wide) cls += ' wide'; if (b && b.eq) cls += ' eq'; if (b && b.fix) cls += ' fx'; if (!a.length) return ''; var nm = a.filter(function (f) { return !/cases\/st-/.test(f.src); }), st = a.filter(function (f) { return /cases\/st-/.test(f.src); }); return '<div class="cv-figs ' + cls + '">' + nm.map(figHTML).join('') + (st.length ? '<div class="cv-stk">' + st.map(figHTML).join('') + '</div>' : '') + '</div>'; }
  var ICO = {
    flame: '<path d="M12 3c1 3.5 4.5 5.5 4.5 10a4.5 4.5 0 0 1-9 0c0-2 1-3.2 2-4.2.3 1.6 1 2.2 1.8 2.4C11.2 8.6 11 5.8 12 3z"/>',
    cards: '<rect x="3.5" y="6" width="11" height="14" rx="2"/><path d="M8 3.5h10a2.5 2.5 0 0 1 2.5 2.5v10"/><circle cx="9" cy="11.5" r="1.6"/><path d="M6.5 17c.6-1.8 4.4-1.8 5 0"/>',
    merch: '<path d="M8.5 4 4 6.5l1.8 3.5L8 9v11h8V9l2.2 1L20 6.5 15.5 4c-.5 1.2-1.9 2-3.5 2s-3-.8-3.5-2z"/>',
    gift: '<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3 9h18M12 9v11"/><path d="M12 9S9.5 8.5 9 6.8 10 4.5 11.2 5.5 12 9 12 9zm0 0s2.5-.5 3-2.2S14 4.5 12.8 5.5 12 9 12 9z"/>',
    notebook: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 3.5v17M12 8h4M12 11.5h4"/>',
    sticker: '<path d="M20.5 12A8.5 8.5 0 1 0 12 20.5c4.7 0 8.5-3.8 8.5-8.5z"/><path d="M20.5 12H16a4 4 0 0 0-4 4v4.5"/><circle cx="9" cy="10" r=".7" fill="currentColor"/><circle cx="14.5" cy="10" r=".7" fill="currentColor"/><path d="M8.8 13.3c1.4 1.4 3.6 1.4 5 0"/>',
    cup: '<path d="M4.5 9h11v4.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M15.5 10.5H17a2.5 2.5 0 0 1 0 5h-1.5"/><path d="M8 3.5c-.8 1 .8 1.5 0 2.5M12 3.5c-.8 1 .8 1.5 0 2.5"/>',
    menu: '<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M8.5 8h7M8.5 11.5h7M8.5 15h4"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9L3.5 9.7l5.9-.8z"/>',
    stand: '<path d="M3.5 20.5h17"/><rect x="5" y="4" width="14" height="11" rx="1"/><path d="M9 15v5.5M15 15v5.5M8 8h8"/>',
    tote: '<path d="M6 8h12l1.2 12.5H4.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-1 1.6-2.1-.4-1.2.3-2.4 1.6-2.4H17a3.5 3.5 0 0 0 3.5-3.5C20.5 7 16.8 3.5 12 3.5z"/><circle cx="7.8" cy="11" r=".8" fill="currentColor"/><circle cx="10.5" cy="7.5" r=".8" fill="currentColor"/><circle cx="15" cy="7.8" r=".8" fill="currentColor"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M7 10h6M7 13.5h10"/><circle cx="17" cy="9.5" r="1.2"/>',
    box: '<path d="M3.5 7.5 12 3.5l8.5 4v9L12 20.5l-8.5-4z"/><path d="M3.5 7.5 12 11.5l8.5-4M12 11.5v9"/>'
  };
  function icoHTML(k) { return ICO[k] ? '<span class="ico cv-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ICO[k] + '</svg></span>' : ''; }
  function flipHTML(f, b) {
    var o = '<div class="cv-flips' + (b && b.ar ? ' stk' : '') + '"' + (b && b.ar ? ' style="--ar:' + attr(b.ar) + ';--rad:' + attr(b.rad || '26px') + '"' : '') + '>';
    for (var i = 0; i + 1 < f.length; i += 2) o += '<button type="button" class="cv-flip" aria-pressed="false" aria-label="' + attr(tr(f[i].cap || '') + tr(' — перевернути картку')) + '"><span class="in"><img class="fr" src="' + attr(f[i].src) + '" alt="' + attr(f[i].alt || '') + '" loading="lazy" decoding="async"><img class="bk" src="' + attr(f[i + 1].src) + '" alt="' + attr(f[i + 1].alt || '') + '" loading="lazy" decoding="async"></span>' + (f[i].cap ? '<span class="cv-pill">' + esc(f[i].cap) + '</span>' : '') + '</button>';
    return o + '</div>';
  }
  function showHTML(b) {
    var n = b.items.length;
    return '<section class="cv-show" style="--n:' + n + '" data-n="' + n + '"><div class="cv-show-pin">' + (b.h ? '<h2 class="cv-show-h">' + esc(b.h) + '</h2>' : '') +
      '<div class="cv-show-stage"><div class="cv-show-l">' + b.items.map(function (it) { return '<div class="cv-sl"><h3>' + esc(it.title) + '</h3>' + (it.author ? '<p>' + esc(it.author) + '</p>' : '') + '</div>'; }).join('') + '</div>' +
      '<div class="cv-show-cov">' + b.items.map(function (it) { return '<img class="cv-sc" src="' + attr(it.img) + '" alt="' + attr(it.title) + '" decoding="async">'; }).join('') + '</div>' +
      '<div class="cv-show-r">' + b.items.map(function (it) { return '<div class="cv-sr">' + (it.credit ? '<p class="cr' + (it.credit === 'Проєкт створений за брифом видавництва.' ? ' one' : '') + '">' + esc(it.credit) + '</p>' : '') + (it.roles ? '<h4>' + esc(it.lab || 'Мій внесок') + '</h4><ul>' + it.roles.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' : '') + (it.note ? '<p class="nt">' + esc(it.note) + '</p>' : '') + '</div>'; }).join('') + '</div></div>' +
      '</div></section>';
  }
  var showEl = null, showCur = null, countDone = {};
  /* мобільний «наїзд» карток: щоб ранні картки не виїжджали раніше за останню, додаємо під стеком запас скролу.
     Рахуємо з реальної висоти карток (залежить від мови й ширини екрана) */
  function stackFix() {
    $$('.cv-steps', caseView).forEach(function (st) {
      var cs = $$(':scope > div', st);
      st.style.removeProperty('--stP');
      if (cs.length < 2 || getComputedStyle(cs[0]).position !== 'sticky') return;
      var n = cs.length, last = cs[n - 1], tl = parseFloat(getComputedStyle(last).top) || 0, hl = last.offsetHeight, need = 0;
      for (var i = 0; i < n - 1; i++) { need = Math.max(need, (parseFloat(getComputedStyle(cs[i]).top) || 0) + cs[i].offsetHeight - tl - hl); }
      if (need > 0) st.style.setProperty('--stP', Math.ceil(need) + 'px');
    });
  }
  addEventListener('resize', function () { if (inCase) stackFix(); });
  function postCase(slug) {
    showEl = caseView.querySelector('.cv-show'); showCur = null; stackFix();
    $$('.cv-vid', caseView).forEach(function (v) { v.muted = true; v.play().catch(function () {}); });
    var cn = caseView.querySelector('[data-count]');
    if (cn) {
      var to = +cn.getAttribute('data-count');
      if (countDone[slug]) { cn.textContent = to; return; }
      var run = function () {
        if (countDone[slug]) return; countDone[slug] = 1;
        if (matchMedia('(prefers-reduced-motion:reduce)').matches) { cn.textContent = to; return; }
        var t0 = performance.now() + 450, D = 2000;
        (function st(now) { if (now < t0) { requestAnimationFrame(st); return; } var k = clamp((now - t0) / D, 0, 1), e = 1 - Math.pow(1 - k, 3); cn.textContent = Math.round(to * e); if (k < 1) requestAnimationFrame(st); else cn.textContent = to; })(t0);
      };
      if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); run(); } }, { threshold: .5 }); io.observe(cn); } else { cn.textContent = to; countDone[slug] = 1; }
    }
  }
  /* телефон: «магніт» для книг у Yakaboo Publishing. Коли скрол зупинився між книгами, доїжджаємо до найближчої, щоб вона стала в фокус */
  var showSnapT = null;
  function armShowSnap() {
    clearTimeout(showSnapT);
    showSnapT = setTimeout(function () {
      if (!MQM.matches || !inCase || touching || !showEl || !showEl.isConnected) return;
      var n = +showEl.getAttribute('data-n'), r = showEl.getBoundingClientRect(), range = r.height - innerHeight; if (range <= 0 || n < 2) return;
      var p = clamp(-r.top / range, 0, 1), t = -.9 + clamp(p / .94, 0, 1) * (n - 1 + .9);
      if (t < 0 || t > n - 1) return; /* поза списком книг не чіпаємо, щоб можна було вийти зі секції */
      var i = clamp(Math.round(t), 0, n - 1), y = scrollY + r.top + ((i + .9) / (n - 1 + .9)) * .94 * range;
      if (Math.abs(y - scrollY) > 3) window.scrollTo({ top: y, behavior: 'smooth' });
    }, 170);
  }
  addEventListener('scroll', function () { if (inCase) armShowSnap(); }, { passive: true });
  addEventListener('touchend', function () { if (inCase) armShowSnap(); }, { passive: true });
  addEventListener('touchcancel', function () { if (inCase) armShowSnap(); }, { passive: true });
  function renderShow(dt) {
    var el = showEl; if (!el || !el.isConnected) return;
    var vh = innerHeight, r = el.getBoundingClientRect(), n = +el.getAttribute('data-n');
    if (r.bottom < -50 || r.top > vh + 50) return;
    var p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1), target = -.9 + clamp(p / .94, 0, 1) * (n - 1 + .9);
    if (showCur === null) showCur = target;
    else if (MQM.matches) { var stp = (target - showCur) * Math.min(1, dt * 5), mx = 2.2 * dt; showCur += clamp(stp, -mx, mx); } /* телефон: плавніше й з обмеженою швидкістю, щоб при швидкому скролі книги не «пролітали» */
    else showCur += (target - showCur) * Math.min(1, dt * 7);
    var cur = showCur;
    var cs = el.querySelectorAll('.cv-sc'), ls = el.querySelectorAll('.cv-sl'), rs = el.querySelectorAll('.cv-sr');
    for (var i = 0; i < n; i++) {
      var d = i - cur, ad = Math.abs(d), o = clamp(1 - ad * 1.25, 0, 1), vis = o > .003;
      var c = cs[i], l = ls[i], r = rs[i], to = clamp(1 - ad * 1.7, 0, 1).toFixed(3);
      c.style.opacity = o.toFixed(3); l.style.opacity = r.style.opacity = to;
      c.style.visibility = l.style.visibility = r.style.visibility = vis ? 'visible' : 'hidden';
      c.style.transform = 'translate3d(0,' + (d * 9).toFixed(2) + '%,0) scale(' + (1 - Math.min(ad, 1) * .1).toFixed(3) + ') rotate(' + (d * 3).toFixed(2) + 'deg)';
      c.style.filter = ad > .02 ? 'blur(' + (Math.min(ad, 1) * 5).toFixed(1) + 'px)' : 'none';
      l.style.transform = 'translate3d(' + (d * -34).toFixed(1) + 'px,' + (d * 22).toFixed(1) + 'px,0)';
      r.style.transform = 'translate3d(' + (d * 34).toFixed(1) + 'px,' + (d * 22).toFixed(1) + 'px,0)';
      c.style.zIndex = ad < .5 ? 2 : 1;
    }
  }
  function caseHTML(slug) {
    var c = CASES[slug], i = S.projects.findIndex(function (p) { return p.slug === slug; }), nx = i < 0 ? '' : S.projects[(i + 1) % N].slug, pv = i < 0 ? '' : S.projects[(i - 1 + N) % N].slug;
    var t = i < 0 ? '' : get('projects.' + i + '.title'), h = '<div class="cv-wrap"><div class="cv-top"><a class="btn cv-back" href="#works" data-cv-back><span>← ' + esc(get('works.back') || 'Усі проєкти') + '</span></a>';
    h += '<h1 class="cv-h">' + esc(c.title || t) + '</h1></div>' + (c.lead ? '<p class="cv-lead">' + (c.count ? esc(c.lead).replace(String(c.count.n), '<span class="cv-num" data-count="' + c.count.n + '">0</span>') : esc(c.lead)) + '</p>' : '');
    if (c.meta && c.meta.length) h += '<dl class="cv-meta">' + c.meta.map(function (m) { return '<div><dt>' + esc(m[0]) + '</dt><dd>' + esc(m[1]) + '</dd></div>'; }).join('') + '</dl>';
    if (c.note) h += '<p class="cv-note">' + esc(c.note) + '</p>';
    if (c.brief && c.brief.length) h += '<dl class="cv-brief">' + c.brief.map(function (m) { return '<div><dt>' + esc(m[0]) + '</dt><dd>' + esc(m[1]) + '</dd></div>'; }).join('') + '</dl>';
    (c.blocks || []).forEach(function (b) {
      if (b.type === 'showcase') { h += showHTML(b); return; }
      if (b.type === 'videos') { h += '<section class="cv-vids">' + b.videos.map(function (v) { return '<video class="cv-vid" src="' + attr(v.src) + '" poster="' + attr(v.poster || '') + '" muted loop playsinline preload="metadata" aria-label="' + attr(v.alt || '') + '"></video>'; }).join('') + '</section>'; return; }
      if (b.type === 'link') { h += '<p class="cv-linkrow"><a class="btn cv-link" href="' + attr(b.url) + '" target="_blank" rel="noopener"><span>' + esc(b.label) + ' ↗</span></a></p>'; return; }
      h += '<section class="cv-chap' + (b.type === 'steps' ? ' st' : '') + '">' + icoHTML(b.ico) + (b.h ? (b.hM ? '<h2><span class="hd">' + esc(b.h) + '</span><span class="hm">' + esc(b.hM) + '</span></h2>' : '<h2>' + esc(b.h) + '</h2>') : '') + (b.p || []).map(function (p, pi) { var m = b.pM && b.pM[pi]; return m ? '<p class="dk">' + esc(p) + '</p><p class="mb">' + esc(m) + '</p>' : '<p>' + esc(p) + '</p>'; }).join('');
      if (b.type === 'steps') h += '<div class="cv-steps' + (b.sico ? ' ic' : '') + '">' + b.steps.map(function (s, si) { return '<div>' + (b.sico ? icoHTML(b.sico[si]) : '') + '<h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></div>'; }).join('') + '</div>';
      else if (b.type === 'items') h += b.items.map(function (it) { return '<div class="cv-item"><h3>' + esc(it.h) + '</h3>' + (it.p ? '<p>' + esc(it.p) + '</p>' : '') + figsHTML(it.figs || []) + '</div>'; }).join('');
      else if (b.flip) h += flipHTML(b.figs || [], b);
      else h += figsHTML(b.figs || [], b);
      h += '</section>';
    });
    if (i >= 0) h += '<nav class="cv-nav"><a class="btn" href="#case-' + pv + '"><span>← ' + esc(get('projects.' + ((i - 1 + N) % N) + '.title')) + '</span></a><a class="btn" href="#case-' + nx + '"><span>' + esc(get('projects.' + ((i + 1) % N) + '.title')) + ' →</span></a></nav></div>'; else h += '</div>';
    return h;
  }
  function toTop() { var de = document.documentElement, pv = de.style.scrollBehavior; de.style.scrollBehavior = 'auto'; window.scrollTo(0, 0); de.scrollTop = 0; document.body.scrollTop = 0; requestAnimationFrame(function () { window.scrollTo(0, 0); requestAnimationFrame(function () { window.scrollTo(0, 0); de.style.scrollBehavior = pv; }); }); }
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  function route() {
    var m = /^#case-([a-z0-9-]+)$/.exec(location.hash), slug = m && CASES[m[1]] ? m[1] : '';
    if (slug) {
      if (!inCase) savedY = window.scrollY;
      if (!inCase) countDone = {}; caseView.innerHTML = caseHTML(slug); caseView.hidden = false; postCase(slug); caseView.setAttribute('data-slug', slug);
      document.body.classList.add('case-open'); inCase = true; toTop();
      var pi = S.projects.findIndex(function (p) { return p.slug === slug; }); document.title = (pi < 0 ? tr(CASES[slug].title) : get('projects.' + pi + '.title')) + ' · ' + get('meta.title');
    } else if (inCase) {
      inCase = false; caseView.hidden = true; caseView.innerHTML = ''; document.body.classList.remove('case-open');
      document.title = get('meta.title'); sizeWorks(); if (hasST) ScrollTrigger.refresh();
      var tg = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
      var de2 = document.documentElement; de2.style.scrollBehavior = 'auto'; if (tg) tg.scrollIntoView(); else window.scrollTo(0, savedY); requestAnimationFrame(function () { de2.style.scrollBehavior = ''; });
    }
  }
  addEventListener('hashchange', route);
  caseView.addEventListener('click', function (e) { var f = e.target.closest('.cv-flip'); if (!f) return; var on = f.classList.toggle('on'); f.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  caseView.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cv-back]'); if (!b) return;
    e.preventDefault(); location.hash = '';
  });
  var langBtns = $$('[data-lang]'); langBtns.forEach(function (b) { b.addEventListener('click', function () { if (inCase) route2(); }); });
  function route2() { var s = caseView.getAttribute('data-slug'); if (s) { caseView.innerHTML = caseHTML(s); postCase(s); } }
  route();

  /* курсор: срібна стріла, hotspot = кінчик серця */
  (function () {
    if (!window.matchMedia || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    var cur = $('#acur'), HOV = 'a,button,.pc,[data-open],label,select,summary';
    document.addEventListener('mousemove', function (e) {
      if (!cur.classList.contains('on')) { root.classList.add('has-cur'); cur.classList.add('on'); }
      cur.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
      var t = e.target && e.target.closest ? e.target : null;
      cur.classList.toggle('hov', !!(t && t.closest(HOV)));
      cur.classList.toggle('txt', !!(t && t.closest('input,textarea')));
    }, { passive: true });
    document.addEventListener('mousedown', function () { cur.classList.add('dn'); });
    document.addEventListener('mouseup', function () { cur.classList.remove('dn'); });
    document.documentElement.addEventListener('mouseleave', function () { cur.classList.remove('on'); });
    document.documentElement.addEventListener('mouseenter', function () { if (root.classList.contains('has-cur')) cur.classList.add('on'); });
  })();

  /* для тестів */
  window.__site = { goProject: goProject, state: function () { return { ca: ca, idx: curIdx, sceneP: scProg.p, st: hasST }; } };
})();

/* research → мем. Працює і з мишкою (наведення), і на телефоні (тап) */
(function () {
  if (window.__researchInit) return; window.__researchInit = 1;
  /* стилі вбудовано сюди, щоб не залежати від style.css; картинка: img/meme-research.webp */
  (function () { var s = document.createElement('style'); s.textContent = '.rsch{position:relative;display:inline-block;cursor:pointer;border-bottom:2px dotted currentColor;-webkit-tap-highlight-color:transparent;touch-action:manipulation}\n.rsch::after{content:"";position:absolute;left:50%;bottom:calc(100% + 10px);width:clamp(120px,14vw,200px);aspect-ratio:1;background:url("__IMG__") center/contain no-repeat;opacity:0;pointer-events:none;z-index:60;transform:translateX(calc(-50% + var(--dx,0px))) translateY(14px) scale(.4) rotate(-12deg);transform-origin:50% 100%;transition:opacity .25s ease,transform .45s cubic-bezier(.34,1.56,.64,1)}\n.rsch.dn::after{bottom:auto;top:calc(100% + 10px);transform-origin:50% 0;transform:translateX(calc(-50% + var(--dx,0px))) translateY(-14px) scale(.4) rotate(12deg)}\n.rsch.on::after{opacity:1;transform:translateX(calc(-50% + var(--dx,0px))) translateY(0) scale(1) rotate(0deg)}\n@media (hover:hover) and (pointer:fine){.rsch:hover::after,.rsch:focus-visible::after{opacity:1;transform:translateX(calc(-50% + var(--dx,0px))) translateY(0) scale(1) rotate(0deg)}}\n@media (max-width:760px){.rsch::after{width:clamp(110px,38vw,170px)}}'.replace('__IMG__', new URL('img/meme-research.webp', document.baseURI).href); document.head.appendChild(s); })();
  var re = /\b(research)\b/gi, canHover = matchMedia('(hover:hover) and (pointer:fine)').matches, timer = null, openY = 0, lastT = 0;

  /* ставить мем у видиме місце: не виходить за краї екрана, а біля верху показується під словом */
  function place(sp) {
    var r = sp.getBoundingClientRect(), cs = getComputedStyle(sp, '::after'),
        w = parseFloat(cs.width) || 160, vw = document.documentElement.clientWidth, pad = 10,
        cx = r.left + r.width / 2, dx = 0;
    if (cx - w / 2 < pad) dx = pad - (cx - w / 2);
    else if (cx + w / 2 > vw - pad) dx = (vw - pad) - (cx + w / 2);
    sp.style.setProperty('--dx', dx.toFixed(0) + 'px');
    sp.classList.toggle('dn', r.top < w + 90); /* мало місця зверху (меню) → мем під словом */
  }
  function closeAll(except) {
    document.querySelectorAll('.rsch.on').forEach(function (e) { if (e !== except) e.classList.remove('on'); });
  }
  function toggle(sp) {
    var now = Date.now(); if (now - lastT < 350) return; lastT = now; /* захист від подвійного спрацювання тапу */
    var open = !sp.classList.contains('on');
    closeAll(sp);
    if (open) { openY = window.pageYOffset; place(sp); sp.classList.add('on'); clearTimeout(timer); timer = setTimeout(function () { sp.classList.remove('on'); }, 4000); }
    else sp.classList.remove('on');
  }

  function wrap(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) {
      re.lastIndex = 0;
      if (re.test(n.nodeValue) && !n.parentNode.closest('script,style,.rsch')) list.push(n);
    }
    list.forEach(function (t) {
      var f = document.createDocumentFragment(), s = t.nodeValue, last = 0, m;
      re.lastIndex = 0;
      while ((m = re.exec(s))) {
        f.appendChild(document.createTextNode(s.slice(last, m.index)));
        var sp = document.createElement('span');
        sp.className = 'rsch'; sp.tabIndex = 0; sp.setAttribute('role', 'button'); sp.textContent = m[0];
        sp.addEventListener('click', function (e) { e.stopPropagation(); toggle(this); });
        sp.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(this); } });
        if (canHover) sp.addEventListener('mouseenter', function () { place(this); });
        f.appendChild(sp);
        last = m.index + m[0].length;
      }
      f.appendChild(document.createTextNode(s.slice(last)));
      t.parentNode.replaceChild(f, t);
    });
  }
  document.addEventListener('click', function () { closeAll(); });
  addEventListener('scroll', function () { if (Math.abs(window.pageYOffset - openY) > 80) closeAll(); }, { passive: true });
  wrap(document.body); window.__researchCount = document.querySelectorAll('.rsch').length;
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      m.addedNodes.forEach(function (x) {
        if (x.nodeType === 1) wrap(x);
        else if (x.nodeType === 3 && m.target.nodeType === 1 && !m.target.closest('.rsch')) wrap(m.target);
      });
    });
  }).observe(document.body, { childList: true, subtree: true });
})();
