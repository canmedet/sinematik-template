/* ==========================================================================
   Sinematik — ortak katman: düzen (header/nav/footer), bileşenler, depolama,
   modallar, canlı arama. Sayfa çizimleri pages.js içindedir.
   ========================================================================== */
window.APP = (function () {
  'use strict';
  const D = window.SNM, I = window.I18N || { lang: 'tr', base: 'tr', t: (s) => s };
  const EN = I.lang === 'en';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const qs = (k) => new URLSearchParams(location.search).get(k);
  const IMG = (n) => 'assets/img/' + n + '.jpg';

  // ---------- depolama ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem('snm_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('snm_' + k, JSON.stringify(v)); } catch (e) { /* yok */ } }
  };
  const user = () => store.get('user', null);
  function toggleIn(k, val) {
    const a = store.get(k, []), i = a.indexOf(val);
    if (i > -1) a.splice(i, 1); else a.unshift(val);
    store.set(k, a); return i === -1;
  }
  const has = (k, val) => store.get(k, []).indexOf(val) > -1;

  // ---------- metin yardımcıları ----------
  const LANG = { yerli: 'Yerli Film', multi: 'Dublaj & Altyazı', sub: 'Türkçe Altyazı' };
  const LANG_S = { yerli: 'Yerli', multi: 'Dublaj', sub: 'Altyazı' };
  const MONTHS = EN ? ['January','February','March','April','May','June','July','August','September','October','November','December']
    : ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  function dayAgo(n) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return d; }
  function fmtDate(n) { const d = dayAgo(n); return EN ? MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear() : d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  function ago(days) {
    if (days <= 0) return 'Bugün';
    if (days === 1) return 'Dün';
    if (days < 7) return days + ' gün önce';
    if (days < 30) return Math.floor(days / 7) + ' hafta önce';
    if (days < 365) return Math.floor(days / 30) + ' ay önce';
    return Math.floor(days / 365) + ' yıl önce';
  }
  function agoMin(m) {
    if (m < 1) return 'Az önce';
    if (m < 60) return m + ' dakika önce';
    if (m < 1440) return Math.floor(m / 60) + ' saat önce';
    return Math.floor(m / 1440) + ' gün önce';
  }
  const num = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, EN ? ',' : '.');
  const desc = (x) => (EN && x.descEn) ? x.descEn : x.desc;
  const href = (x) => x.type === 'film' ? 'film.html?id=' + x.id : x.type === 'dizi' ? 'dizi.html?id=' + x.id : 'seri.html?id=' + x.id;
  const epHref = (s, se, e) => 'bolum.html?id=' + s.id + '&s=' + se + '&e=' + e;
  const sub = (x) => x.type === 'film' ? x.y + ' - ' + LANG[x.lang] : x.y + ' - ' + x.seasons.length + ' Sezon';

  // ---------- bileşenler ----------
  function card(x, cls) {
    const box = x.type === 'seri';
    const poster = box ? 'p-' + x.items[x.items.length - 1] : 'p-' + x.id;
    return '<article class="card ' + (cls || 'c6') + '"><div class="poster">' +
      '<a href="' + href(x) + '" title="' + esc(x.t) + '"><img src="' + IMG(poster) + '" alt="' + esc(x.t) + '" loading="lazy" width="149" height="224"></a>' +
      '<span class="imdb"><small>IMDb</small>' + (box ? x.imdb : x.imdb.toFixed(1)) + '</span>' +
      '<div class="fig"><div class="ttl">' + esc(x.t) + '</div><div class="meta">' +
      (box ? '<span class="yil">' + x.items.length + ' Film</span><span class="lang multi">BoxSet</span>'
           : '<span class="yil">' + x.y + '</span><span class="lang ' + x.lang + '">' + LANG[x.lang] + '</span>') +
      '</div></div></div></article>';
  }
  function epCard(it, cls) {
    const s = it.s, e = it.e;
    return '<article class="card ep ' + (cls || 'c5') + '"><div class="poster">' +
      '<a href="' + epHref(s, it.se, e.n) + '" title="' + esc(s.t) + '"><img src="' + IMG(e.img) + '" alt="' + esc(s.t) + '" loading="lazy" width="182" height="100"></a>' +
      '<span class="flag">' + LANG_S[s.lang] + '</span>' +
      '<div class="fig"><div class="serie">' + esc(s.t) + '</div><div class="sezon">' + it.se + '. Sezon <b>' + e.n + '. Bölüm</b></div></div></div>' +
      '<span class="time">' + ago(e.ago) + '</span></article>';
  }
  function top(x, i) {
    return '<a class="top" href="' + href(x) + '"><span class="no">' + (i + 1) + '</span><span class="im"><img src="' + IMG('p-' + x.id) + '" alt="" loading="lazy"></span>' +
      '<span class="rt">' + x.imdb.toFixed(1) + '</span><div class="art"><div class="t">' + esc(x.t) + '</div><div class="m">' + sub(x) + '</div></div></a>';
  }
  function wItem(x) {
    return '<a class="w-item" href="' + href(x) + '"><img src="' + IMG('p-' + x.id) + '" alt="" loading="lazy"><div class="d"><div class="t">' + esc(x.t) + '</div>' +
      '<div class="m"><span class="y">' + x.y + '</span><span class="i">IMDb ' + x.imdb.toFixed(1) + '</span><span class="lang ' + x.lang + '">' + LANG_S[x.lang] + '</span></div></div></a>';
  }
  function secH(title, more, tag) {
    tag = tag || 'h2';
    return '<div class="sec-h"><' + tag + '>' + title + '</' + tag + '>' + (more ? '<a class="see-all" href="' + more + '">Hepsini Gör</a>' : '') + '</div>';
  }
  function pick(list, n, seed) {
    const a = list.slice(), out = [];
    let h = D.hash(String(seed || location.pathname + location.search));
    while (out.length < n && a.length) { h = (h * 1103515245 + 12345) & 0x7fffffff; out.push(a.splice(h % a.length, 1)[0]); }
    return out;
  }
  function sidebar(opt) {
    opt = opt || {};
    const like = pick(D.all.filter((x) => !opt.not || x !== opt.not), 6, opt.seed);
    return '<aside class="sidebar">' + (opt.top || '') +
      '<a class="robot" href="robot.html">' + IC('robot') + ' Film ve Dizi Robotu</a>' +
      '<div class="rand"><button class="rf" data-rand="film" type="button">Rastgele Film</button><button class="rd" data-rand="dizi" type="button">Rastgele Dizi</button></div>' +
      '<div class="widget"><div class="w-title">İlginizi Çekebilir</div>' + like.map(wItem).join('') + '</div>' +
      '<div class="gside"><h2>Türler</h2><ul>' + D.GENRES.map((g) => '<li><a href="tur.html?g=' + encodeURIComponent(g) + '"' + (opt.genre === g ? ' class="on"' : '') + '>' + g + '</a></li>').join('') + '</ul></div>' +
      '</aside>';
  }
  function pager(total, per, cur) {
    const pages = Math.ceil(total / per); if (pages < 2) return '';
    let h = '<div class="pager">';
    if (cur > 1) h += '<button data-go="' + (cur - 1) + '" type="button">Önceki</button>';
    const from = Math.max(1, Math.min(cur - 2, pages - 4)), to = Math.min(pages, from + 4);
    for (let i = from; i <= to; i++) h += '<button data-go="' + i + '"' + (i === cur ? ' class="on" aria-current="page"' : '') + ' type="button">' + i + '</button>';
    h += '<button data-go="' + (cur + 1) + '"' + (cur >= pages ? ' disabled' : '') + ' type="button">Sonraki</button>';
    h += '<button data-go="' + pages + '"' + (cur >= pages ? ' disabled' : '') + ' type="button">Son Sayfa</button>';
    return h + '</div>';
  }
  function crumbs(list) {
    return '<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Ana Sayfa</a>' + list.map((c, i) => i === list.length - 1 ? '<span>' + esc(c[0]) + '</span>' : '<a href="' + c[1] + '">' + esc(c[0]) + '</a>').join('') + '</nav>';
  }
  function stars(key, base) {
    const mine = store.get('rate', {})[key];
    const score = mine ? ((base * 20 + mine) / 21) : base;
    let h = '<div class="rating" data-rate="' + key + '"><div class="score">' + score.toFixed(1) + '</div><div><div class="stars" role="radiogroup" aria-label="Puan ver">';
    for (let i = 1; i <= 10; i++) h += '<button type="button" data-star="' + i + '"' + (mine && i <= mine ? ' class="on"' : (!mine && i <= Math.round(base) ? ' class="on"' : '')) + ' aria-label="' + i + '">★</button>';
    const votes = (D.get(key.split(':')[0], key.split(':')[1]) || { votes: 100 }).votes + (mine ? 1 : 0);
    return h + '</div><div class="votes">' + num(votes) + ' oy</div></div>' + (mine ? '<span class="mine">Puanınız: ' + mine + '</span>' : '') + '</div>';
  }

  // ---------- yorumlar ----------
  function cmItem(c, i) {
    const txt = EN && c.en ? c.en : c.tr;
    return '<div class="cm"><img src="' + IMG(c.av) + '" alt="" loading="lazy"><div class="sc"><div class="chd"><b>' + esc(c.u) + '</b>' +
      '<span class="ctime">' + agoMin(c.ago) + '</span><span class="reply" data-reply="' + esc(c.u) + '">' + IC('reply') + ' Yanıtla</span>' +
      '<span class="role' + (c.role === 'Yönetici' ? ' admin' : '') + '">' + c.role + '</span></div>' +
      '<p' + (c.spoil ? ' class="spoil" title="Spoiler — görmek için tıklayın"' : '') + '>' + esc(txt) + '</p>' +
      (c.kids && c.kids.length ? '<div class="kids">' + c.kids.map(cmItem).join('') + '</div>' : '') + '</div></div>';
  }
  function comments(key) {
    const mine = (store.get('cm', {})[key] || []).map((c) => Object.assign({}, c, { ago: Math.max(0, Math.round((Date.now() - c.at) / 60000)) }));
    const list = mine.concat(D.commentsFor(key));
    let n = 0; list.forEach((c) => { n += 1 + (c.kids ? c.kids.length : 0); });
    const u = user();
    return '<section class="comments" id="yorumlar" data-cm="' + key + '"><h2>Yorumlar (' + n + ')</h2>' +
      (u ? '<form class="cform"><textarea name="m" placeholder="Yorumunuzu yazın…" maxlength="1000" required></textarea>' +
        '<div class="row"><label><input type="checkbox" name="sp"> Spoiler içeriyor</label><button class="btn" type="submit">Yorum Gönder</button></div></form>'
        : '<p class="must">Yorum yapabilmek için <a href="#" data-login>giriş yapmalısınız</a>.</p>') +
      '<div class="clist">' + list.map(cmItem).join('') + '</div></section>';
  }
  function bindComments(root, rerender) {
    const sec = $('.comments', root); if (!sec) return;
    const key = sec.getAttribute('data-cm');
    const f = $('.cform', sec);
    if (f) f.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const m = f.m.value.trim(); if (m.length < 3) { toast('Yorum en az 3 karakter olmalı'); return; }
      const u = user(), all = store.get('cm', {});
      (all[key] = all[key] || []).unshift({ u: u.name, av: u.av, role: 'Üye', tr: m, en: m, spoil: f.sp.checked, at: Date.now(), kids: [] });
      store.set('cm', all); toast('Yorumunuz eklendi'); rerender();
    });
    sec.addEventListener('click', (ev) => {
      const sp = ev.target.closest('.spoil'); if (sp) sp.classList.toggle('show');
      const r = ev.target.closest('[data-reply]');
      if (r) { if (!f) { openLogin(); return; } f.m.value = '@' + r.getAttribute('data-reply') + ' '; f.m.focus(); }
    });
  }

  // ---------- toast / modal ----------
  let tt;
  function toast(msg) {
    let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = I.t(msg); t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2400);
  }
  function overlay(id, html, wide) {
    let o = document.getElementById(id);
    if (!o) { o = document.createElement('div'); o.className = 'overlay'; o.id = id; document.body.appendChild(o);
      o.addEventListener('click', (e) => { if (e.target === o || e.target.closest('.x')) close(o); }); }
    o.innerHTML = '<div class="modal' + (wide ? ' wide' : '') + '" role="dialog" aria-modal="true"><button class="x" type="button" aria-label="Kapat">' + IC('close') + '</button>' + html + '</div>';
    o.classList.add('open'); document.body.style.overflow = 'hidden';
    const f = $('input,button:not(.x)', o); if (f) setTimeout(() => f.focus(), 30);
    return o;
  }
  function close(o) { (o || $('.overlay.open') || {}).classList && (o || $('.overlay.open')).classList.remove('open'); document.body.style.overflow = ''; }
  function openLogin() {
    const o = overlay('login', '<h3>Giriş Yapın</h3><form class="lform" novalidate>' +
      '<input class="inp" name="u" placeholder="Kullanıcı Adı" autocomplete="username" required>' +
      '<input class="inp" name="p" type="password" placeholder="Şifreniz" autocomplete="current-password" required>' +
      '<label class="chk"><input type="checkbox" name="r" checked> Beni Hatırla</label>' +
      '<button class="btn" type="submit">Giriş Yap</button></form>' +
      '<div class="links"><a href="kayit.html">Yeni Hesap Oluştur</a><a href="#" data-forgot>Şifremi Unuttum!</a></div>');
    $('.lform', o).addEventListener('submit', (e) => {
      e.preventDefault(); const f = e.target, u = f.u.value.trim();
      if (u.length < 3) { toast('Kullanıcı adı en az 3 karakter olmalı'); f.u.focus(); return; }
      if (f.p.value.length < 4) { toast('Şifre en az 4 karakter olmalı'); f.p.focus(); return; }
      login(u);
    });
    $('[data-forgot]', o).addEventListener('click', (e) => { e.preventDefault(); toast('Demo: şifre sıfırlama bağlantısı gönderildi'); });
  }
  function login(name) {
    const avs = ['av-av1', 'av-av2', 'av-av3', 'av-av4', 'av-sh1', 'av-sh2'];
    store.set('user', { name: name, av: avs[D.hash(name) % avs.length] });
    toast('Hoş geldin, ' + name); setTimeout(() => location.reload(), 500);
  }
  function openAccount() {
    const u = user();
    const o = overlay('account', '<div class="acc"><img src="' + IMG(u.av) + '" alt=""><div><b>' + esc(u.name) + '</b><small>Üye</small></div></div>' +
      '<div class="acc-links"><a href="profil.html">' + IC('user') + ' Hesabım</a><a href="profil.html#fav">' + IC('heart') + ' Favorilerim</a>' +
      '<a href="profil.html#wl">' + IC('list') + ' İzleme Listem</a><a href="#" data-logout>' + IC('logout') + ' Çıkış Yap</a></div>');
    $('[data-logout]', o).addEventListener('click', (e) => { e.preventDefault(); store.set('user', null); location.reload(); });
  }
  function trailer(x) {
    overlay('trailer', '<div class="player on"><img src="' + IMG('b-' + x.id) + '" alt=""><div class="msg"><div><b>' + esc(x.t) + ' — Fragman</b><br>Bu bir şablon demosudur. Fragman bağlantısını js/data.js içinden ekleyebilirsiniz.</div></div></div>', true);
  }

  // ---------- canlı arama ----------
  function norm(s) { return String(s).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i'); }
  function find(q) { const n = norm(q); return D.all.filter((x) => norm(x.t).indexOf(n) > -1 || norm(x.o).indexOf(n) > -1); }
  function searchBox(id) {
    return '<div class="search"><form action="arama.html" role="search"><label class="sr" for="' + id + '">Ara</label>' +
      '<input id="' + id + '" name="q" type="search" autocomplete="off" placeholder="Film & Dizi adı ile Arama Yapın" value="' + esc(qs('q') || '') + '">' +
      '<button type="submit" aria-label="Ara">' + IC('search') + '</button></form><div class="live" role="listbox"></div></div>';
  }
  function bindSearch(box) {
    const inp = $('input', box), live = $('.live', box);
    let tm;
    inp.addEventListener('input', () => {
      clearTimeout(tm);
      tm = setTimeout(() => {
        const q = inp.value.trim();
        if (q.length < 2) { live.classList.remove('open'); return; }
        const r = find(q);
        live.innerHTML = r.length ? r.slice(0, 6).map((x) => '<a href="' + href(x) + '"><img src="' + IMG('p-' + x.id) + '" alt=""><div><div class="t">' + esc(x.t) + '</div><div class="m">' + (x.type === 'film' ? 'Film' : 'Dizi') + ' · ' + x.y + ' · IMDb ' + x.imdb.toFixed(1) + '</div></div></a>').join('') +
          '<a class="all" href="arama.html?q=' + encodeURIComponent(q) + '">Tüm Sonuçlar (' + r.length + ')</a>' : '<div class="none">Sonuç bulunamadı.</div>';
        live.classList.add('open');
      }, 150);
    });
    inp.addEventListener('keydown', (e) => { if (e.key === 'Escape') live.classList.remove('open'); });
    document.addEventListener('click', (e) => { if (!box.contains(e.target)) live.classList.remove('open'); });
  }

  // ---------- düzen ----------
  const NAV = [['index.html', 'Ana Sayfa', 'home'], ['filmler.html', 'Filmler', 'film'], ['diziler.html', 'Diziler', 'tv'], ['bolumler.html', 'Bölümler', 'play'],
    ['imdb.html', 'IMDb En İyiler', 'star'], ['populer.html', 'Popüler', 'eye'], ['seriler.html', 'Seriler', 'list'], ['iletisim.html', 'İletişim', 'mail']];
  const LOGO = '<a class="logo" href="index.html" aria-label="Sinematik ana sayfa">' + IC('logo') + '<b data-i18n-skip>Sinematik</b></a>';
  function langSw() {
    return '<div class="langsw" data-i18n-skip><button type="button" data-lang="tr"' + (EN ? '' : ' class="on"') + '>TR</button><button type="button" data-lang="en"' + (EN ? ' class="on"' : '') + '>EN</button></div>';
  }
  function layout(active, main) {
    const u = user();
    const ub = '<button class="user-btn" type="button" data-user aria-label="' + (u ? 'Hesabım' : 'Giriş Yap') + '">' + (u ? '<img src="' + IMG(u.av) + '" alt="">' : IC('user')) + '</button>';
    const nav = NAV.map((n) => '<a href="' + n[0] + '"' + (n[0] === active ? ' class="on" aria-current="page"' : '') + '>' + n[1] + '</a>').join('');
    document.body.insertAdjacentHTML('afterbegin',
      '<a class="sr" href="#main">İçeriğe geç</a>' +
      '<div class="rhdr"><button type="button" data-menu aria-label="Menü">' + IC('menu') + '</button>' + LOGO + '<button type="button" data-msearch aria-label="Ara">' + IC('search') + '</button></div>' +
      '<div class="rsearch">' + searchBox('q2') + '</div>' +
      '<div class="wrap"><header class="hdr">' + LOGO + '<div class="hdr-r">' + searchBox('q1') + ub + '</div></header>' +
      '<nav class="nav" aria-label="Ana menü">' + nav + '</nav>' +
      '<main id="main">' + main + '</main>' +
      '<footer class="ftr"><div class="txt"><strong>Sinematik</strong>, film ve dizi arşivleri için hazırlanmış açık kaynak bir HTML şablonudur. ' +
      'Afiş ızgaraları, bölüm listeleri, IMDb sıralamaları, tür sayfaları, yorumlar ve film robotu gibi bölümlerin tamamı saf HTML, CSS ve JavaScript ile yazılmıştır; ' +
      'herhangi bir kütüphane ya da sunucu gerektirmez. Bu sayfadaki içerikler yalnızca tanıtım amaçlı örnek verilerdir ve gerçek bir yayın hizmeti sunulmaz.</div>' +
      '<div class="bot"><span>© ' + new Date().getFullYear() + ' Sinematik · Demo şablon</span><div class="links"><a href="filmler.html">Filmler</a><a href="diziler.html">Diziler</a><a href="robot.html">Film Robotu</a><a href="iletisim.html">İletişim</a></div>' +
      langSw() + '<button class="totop" type="button" aria-label="Yukarı çık">' + IC('up') + '</button></div></footer></div>' +
      '<div class="mshade" data-menu></div><aside class="mmenu" aria-label="Mobil menü">' + nav +
      '<div class="lbl">Hesap</div>' + (u ? '<a href="profil.html">Hesabım</a><a href="#" data-user>Çıkış / Hesap</a>' : '<a href="#" data-login>Giriş Yap</a><a href="kayit.html">Yeni Hesap Oluştur</a>') +
      '<div class="lbl">Dil</div>' + langSw() + '</aside>');
    $$('.search').forEach(bindSearch);
  }
  function bindGlobal() {
    document.addEventListener('click', (e) => {
      const t = e.target;
      if (t.closest('[data-menu]')) { document.body.classList.toggle('menu-open'); return; }
      if (t.closest('[data-msearch]')) { document.body.classList.toggle('search-open'); const i = $('#q2'); if (i) i.focus(); return; }
      if (t.closest('[data-login]')) { e.preventDefault(); document.body.classList.remove('menu-open'); openLogin(); return; }
      if (t.closest('[data-user]')) { e.preventDefault(); document.body.classList.remove('menu-open'); user() ? openAccount() : openLogin(); return; }
      if (t.closest('.totop')) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      const l = t.closest('[data-lang]'); if (l) { if (window.I18N && I18N.set) I18N.set(l.getAttribute('data-lang')); return; }
      const r = t.closest('[data-rand]');
      if (r) { const list = r.getAttribute('data-rand') === 'film' ? D.films : D.series; location.href = href(list[Math.floor(Math.random() * list.length)]); return; }
      const g = t.closest('[data-go]');
      if (g) { const u = new URL(location.href); u.searchParams.set('sayfa', g.getAttribute('data-go')); location.href = u.href; }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); document.body.classList.remove('menu-open'); } });
  }
  function rel(list) {
    return '<div class="rel-wrap"><button class="rel-nav p" type="button" aria-label="Geri">' + IC('left') + '</button><div class="rel">' +
      list.map((x) => '<a href="' + href(x) + '" title="' + esc(x.t) + '"><img src="' + IMG('p-' + x.id) + '" alt="" loading="lazy"><span>' + esc(x.t) + '</span></a>').join('') +
      '</div><button class="rel-nav n" type="button" aria-label="İleri">' + IC('right') + '</button></div>';
  }
  function bindRel(root) {
    $$('.rel-wrap', root).forEach((w) => {
      const r = $('.rel', w);
      $('.p', w).addEventListener('click', () => { r.scrollLeft -= 312; });
      $('.n', w).addEventListener('click', () => { r.scrollLeft += 312; });
    });
  }
  function bindRating(root, rerender) {
    $$('.rating', root).forEach((el) => {
      el.addEventListener('click', (e) => {
        const b = e.target.closest('[data-star]'); if (!b) return;
        const r = store.get('rate', {}); r[el.getAttribute('data-rate')] = +b.getAttribute('data-star'); store.set('rate', r);
        toast('Puanınız kaydedildi: ' + b.getAttribute('data-star') + '/10'); rerender();
      });
    });
  }

  return { D, I, EN, $, $$, esc, qs, IMG, store, user, toggleIn, has, LANG, LANG_S, fmtDate, ago, agoMin, num, desc, href, epHref, sub,
    card, epCard, top, wItem, secH, pick, sidebar, pager, crumbs, stars, comments, bindComments, toast, overlay, close, openLogin, login, trailer,
    find, layout, bindGlobal, rel, bindRel, bindRating };
})();
