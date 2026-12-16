/* ==========================================================================
   Sinematik — sayfa çizimleri. <body data-page="..."> değerine göre çalışır.
   ========================================================================== */
(function () {
  'use strict';
  const A = window.APP, T = A.I.t, D = A.D, $ = A.$, $$ = A.$$, esc = A.esc, IMG = A.IMG;
  const page = document.body.getAttribute('data-page') || 'home';
  const byAgo = (a, b) => a.ago - b.ago;
  const byViews = (a, b) => b.views - a.views;
  const byImdb = (a, b) => b.imdb - a.imdb;
  const cur = () => Math.max(1, parseInt(A.qs('sayfa'), 10) || 1);
  const notFound = () => '<div class="module"><div class="content"><div class="nf"><b>404</b><p>Aradığınız içerik bulunamadı.</p><a class="btn" href="index.html" style="display:inline-flex;align-items:center">Ana Sayfaya Dön</a></div></div>' + A.sidebar() + '</div>';
  const NAVMAP = { home: 'index.html', filmler: 'filmler.html', film: 'filmler.html', diziler: 'diziler.html', dizi: 'diziler.html', bolumler: 'bolumler.html', bolum: 'bolumler.html',
    imdb: 'imdb.html', populer: 'populer.html', seriler: 'seriler.html', seri: 'seriler.html', iletisim: 'iletisim.html' };

  // ---------- liste sayfası ----------
  function listing(title, items, opt) {
    opt = opt || {};
    const per = opt.per || 16, p = cur(), slice = items.slice((p - 1) * per, p * per);
    const render = opt.ep ? (x) => A.epCard(x, 'c3') : (x) => A.card(x, 'c4');
    return '<div class="module"><div class="content">' + A.secH(title, null, 'h1') + (opt.intro || '') +
      (slice.length ? '<div class="items">' + slice.map(render).join('') + '</div>' : '<div class="empty">' + (opt.empty || 'Gösterilecek içerik bulunamadı.') + '</div>') +
      A.pager(items.length, per, p) + '</div>' + A.sidebar({ genre: opt.genre }) + '</div>';
  }
  const latestEps = () => { const seen = {}, out = []; D.episodes.forEach((x) => { if (!seen[x.s.id]) { seen[x.s.id] = 1; out.push(x); } }); return out; };

  // ---------- ana sayfa ----------
  function home() {
    const sl = ['dune2', 'dahmer', 'oppenheimer', 'lastofus', 'romulus', 'moneyheist', 'joker', 'you', 'pirates1', 'nightagent', 'billions', 'them']
      .map((id) => D.get('film', id) || D.get('dizi', id));
    const slider = '<section class="slider" aria-label="Öne çıkanlar"><div class="sl-view"><div class="sl-track">' +
      sl.map((x) => '<div class="sl-item"><a href="' + A.href(x) + '"><img src="' + IMG('b-' + x.id) + '" alt="' + esc(x.t) + '"><div class="data"><div class="t">' + esc(x.t) + '</div>' +
        '<span class="yil">' + x.y + '</span><span class="dil">' + (x.type === 'film' ? A.LANG[x.lang] : x.seasons.length + ' Sezon') + '</span></div></a></div>').join('') +
      '</div></div><div class="sl-dots"></div></section>';
    const tabs = [['Popüler Filmler', D.films.slice().sort(byViews), 'Tüm Popüler Filmler İçin Tıkla', 'populer.html?tip=film'],
      ['Popüler Diziler', D.series.slice().sort(byViews), 'Tüm Popüler Diziler İçin Tıkla', 'populer.html?tip=dizi'],
      ['En Çok İzlenen', D.all.slice().sort(byViews), 'Tüm Listeyi Görmek İçin Tıkla', 'populer.html']];
    const duo = '<div class="duo"><div><div class="tabs-h" role="tablist">' + tabs.map((t, i) => '<button type="button" role="tab"' + (i ? '' : ' class="on"') + ' data-tab="' + i + '">' + t[0] + '</button>').join('') + '</div>' +
      tabs.map((t, i) => '<div class="tpane' + (i ? '' : ' on') + '" role="tabpanel">' + t[1].slice(0, 5).map(A.top).join('') + '<a class="anabtn" href="' + t[3] + '">' + t[2] + '</a></div>').join('') + '</div>' +
      '<div class="genres"><h3>Film & Dizi Türleri</h3><div class="glist scroll">' + D.GENRES.map((g) => '<a href="tur.html?g=' + encodeURIComponent(g) + '">' + g + '</a>').join('') + '</div></div></div>';
    return slider + '<div class="module"><div class="content">' +
      A.secH('Yeni Filmler', 'filmler.html') + '<div class="items">' + D.films.slice().sort(byAgo).slice(0, 12).map((x) => A.card(x, 'c6')).join('') + '</div>' +
      A.secH('Yeni Bölümler', 'bolumler.html') + '<div class="items">' + latestEps().slice(0, 10).map((x) => A.epCard(x, 'c5')).join('') + '</div>' +
      A.secH('Son Eklenen Diziler', 'diziler.html') + '<div class="items">' + D.series.slice().sort(byAgo).slice(0, 12).map((x) => A.card(x, 'c6')).join('') + '</div>' +
      duo + '</div></div>';
  }
  function bindHome() {
    const track = $('.sl-track'), items = $$('.sl-item'), dots = $('.sl-dots');
    let pg = 0, tm;
    const per = () => (window.innerWidth <= 760 ? 2 : 4);
    const pages = () => Math.ceil(items.length / per());
    function drawDots() { dots.innerHTML = Array.from({ length: pages() }, (_, i) => '<button type="button" aria-label="' + (i + 1) + '"' + (i === pg ? ' class="on"' : '') + ' data-dot="' + i + '"></button>').join(''); }
    function go(i) { pg = (i + pages()) % pages(); track.style.transform = 'translateX(-' + pg * 100 + '%)'; drawDots(); }
    function auto() { clearInterval(tm); tm = setInterval(() => go(pg + 1), 5000); }
    dots.addEventListener('click', (e) => { const d = e.target.closest('[data-dot]'); if (d) { go(+d.getAttribute('data-dot')); auto(); } });
    $('.slider').addEventListener('mouseenter', () => clearInterval(tm));
    $('.slider').addEventListener('mouseleave', auto);
    let sx = null;
    track.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) { go(pg + (dx < 0 ? 1 : -1)); auto(); } sx = null; });
    window.addEventListener('resize', () => go(Math.min(pg, pages() - 1)));
    go(0); auto();
    $('.tabs-h').addEventListener('click', (e) => {
      const b = e.target.closest('[data-tab]'); if (!b) return;
      $$('.tabs-h button').forEach((x) => x.classList.toggle('on', x === b));
      $$('.tpane').forEach((p, i) => p.classList.toggle('on', i === +b.getAttribute('data-tab')));
    });
  }

  // ---------- film ----------
  function film(rerender) {
    const x = D.get('film', A.qs('id') || 'dune2'); if (!x) return notFound();
    const key = 'film:' + x.id, fav = A.has('fav', key), wl = A.has('wl', key);
    const like = D.films.filter((y) => y !== x && y.g.some((g) => x.g.indexOf(g) > -1)).sort(byImdb).slice(0, 12);
    return '<div class="module"><div class="content single">' +
      '<div class="player"><img src="' + IMG('b-' + x.id) + '" alt="' + esc(x.t) + '"><button class="play" type="button" aria-label="Oynat">' + IC('play') + '</button>' +
      '<div class="msg"><div><b>' + esc(x.t) + '</b><br>Bu bir şablon demosudur. Oynatıcı alanına kendi video kaynağınızı bağlayabilirsiniz.</div></div></div>' +
      '<div class="control"><span class="dilx ' + x.lang + '">' + A.LANG[x.lang] + '</span><div class="uctl">' +
      '<button type="button" class="tip' + (fav ? ' on' : '') + '" data-tog="fav" data-tip="' + T(fav ? 'Favorilerden Çıkar' : 'Favorilere Ekle') + '" aria-label="Favori">' + IC('heart') + '</button>' +
      '<button type="button" class="tip' + (wl ? ' on' : '') + '" data-tog="wl" data-tip="' + T(wl ? 'İzleme Listesinden Çıkar' : 'İzleme Listesine Ekle') + '" aria-label="İzleme listesi">' + IC('list') + '</button></div>' +
      '<button class="trailer-btn" type="button" data-trailer>' + IC('trailer') + ' Fragmanı izle</button></div>' +
      '<div class="sheader"><div class="poster"><img src="' + IMG('p-' + x.id) + '" alt="' + esc(x.t) + '"></div><div class="data"><h1>' + esc(x.t) + '</h1>' +
      '<div class="extra"><span>' + x.c + '</span><span>' + x.d + ' Dak.</span><span class="date">' + x.y + '</span><span class="age">13+</span></div>' +
      A.stars(key, x.imdb) + '<div class="sgen">' + x.g.map((g) => '<a href="tur.html?g=' + encodeURIComponent(g) + '">' + g + '</a>').join('') + '</div></div></div>' +
      '<div class="sbox"><div class="desc"><p>' + esc(A.desc(x)) + '</p></div></div>' +
      '<div class="sbox" style="padding-top:0">' +
      [['Orijinal Adı', esc(x.o)], ['Yayın Tarihi', x.y], ['IMDb Puanı', x.imdb.toFixed(1) + ' / 10'], ['Yönetmen', esc(x.dir)], ['Ülke', x.c], ['Süre', x.d + ' Dak.'], ['Dil', A.LANG[x.lang]], ['Görüntülenme', A.num(x.views)]]
        .map((r) => '<div class="cf"><b>' + r[0] + '</b><span>' + r[1] + '</span></div>').join('') + '</div>' +
      (like.length ? '<div class="sbox"><h2 class="benzer-h">Benzer İçerik</h2>' + A.rel(like) + '</div>' : '') +
      A.comments(key) + A.crumbs([['Filmler', 'filmler.html'], [x.t]]) + '</div>' + A.sidebar({ not: x }) + '</div>';
  }
  function bindToggles(key, rerender) {
    $$('[data-tog]').forEach((b) => b.addEventListener('click', () => {
      const k = b.getAttribute('data-tog'), on = A.toggleIn(k, key);
      A.toast(k === 'fav' ? (on ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı') : (on ? 'İzleme listesine eklendi' : 'İzleme listesinden çıkarıldı'));
      rerender();
    }));
  }
  function bindPlayer() { $$('.player .play').forEach((b) => b.addEventListener('click', () => b.closest('.player').classList.add('on'))); }

  // ---------- dizi ----------
  function dizi() {
    const x = D.get('dizi', A.qs('id') || 'dahmer'); if (!x) return notFound();
    const key = 'dizi:' + x.id, fav = A.has('fav', key), wl = A.has('wl', key), tab = A.qs('tab') === 'bilgi' ? 1 : 0;
    const like = D.series.filter((y) => y !== x && y.g.some((g) => x.g.indexOf(g) > -1)).sort(byImdb).slice(0, 12);
    const seen = A.store.get('seen', []);
    const last = x.seasons.length;
    const seasons = x.seasons.map((se) => '<div class="season' + (se.n === last ? '' : ' closed') + '"><div class="se-q" role="button" tabindex="0" aria-expanded="' + (se.n === last) + '"><span class="no">' + se.n + '</span>' +
      '<span class="t">' + se.n + '. Sezon <i>' + se.y + '</i></span>' + IC('down', 'chev') + '</div><ul class="eps">' +
      se.eps.map((e) => '<li><a href="' + A.epHref(x, se.n, e.n) + '"><img src="' + IMG(e.img) + '" alt="" loading="lazy"><span class="num">' + se.n + ' - ' + e.n + '</span><span class="t">' + e.t + '</span>' +
        (seen.indexOf(x.id + ':' + se.n + ':' + e.n) > -1 ? '<span class="seen">' + IC('check') + ' İzlendi</span>' : '') + '<span class="d">' + A.fmtDate(e.ago) + '</span></a></li>').join('') + '</ul></div>').join('');
    return '<div class="module"><div class="content single">' +
      '<div class="sheader"><div class="poster"><img src="' + IMG('p-' + x.id) + '" alt="' + esc(x.t) + '"></div><div class="data"><h1>' + esc(x.t) + '</h1>' +
      '<div class="extra"><span>' + x.c + '</span><span>' + x.seasons.length + ' Sezon</span><span>' + x.epCount + ' Bölüm</span><span class="date">' + x.y + '</span><span>' + x.net + '</span></div>' +
      A.stars(key, x.imdb) + '<div class="sgen">' + x.g.map((g) => '<a href="tur.html?g=' + encodeURIComponent(g) + '">' + g + '</a>').join('') + '</div></div></div>' +
      '<div class="sbox" style="padding-top:0"><div class="stabs"><div class="uctl big">' +
      '<button type="button" class="tip' + (fav ? ' on' : '') + '" data-tog="fav" data-tip="' + T(fav ? 'Favorilerden Çıkar' : 'Favorilere Ekle') + '" aria-label="Favori">' + IC('heart') + '</button>' +
      '<button type="button" class="tip' + (wl ? ' on' : '') + '" data-tog="wl" data-tip="' + T(wl ? 'İzleme Listesinden Çıkar' : 'İzleme Listesine Ekle') + '" aria-label="İzleme listesi">' + IC('list') + '</button>' +
      '<button type="button" class="tip" data-trailer data-tip="' + T('Fragmanı izle') + '" aria-label="Fragman">' + IC('trailer') + '</button></div>' +
      '<div class="smenu" role="tablist"><button type="button" data-stab="0"' + (tab ? '' : ' class="on"') + '>Bölümler</button><button type="button" data-stab="1"' + (tab ? ' class="on"' : '') + '>Bilgi</button></div></div>' +
      '<div class="tpane' + (tab ? '' : ' on') + '">' + seasons + '</div>' +
      '<div class="tpane' + (tab ? ' on' : '') + '"><div class="desc" style="padding:10px 0"><p>' + esc(A.desc(x)) + '</p></div>' +
      [['Orijinal Adı', esc(x.o)], ['İlk Yayın', x.y], ['Kanal', x.net], ['Yaratıcı', esc(x.dir)], ['Ülke', x.c], ['Sezon / Bölüm', x.seasons.length + ' Sezon · ' + x.epCount + ' Bölüm'], ['IMDb Puanı', x.imdb.toFixed(1) + ' / 10'], ['Dil', A.LANG[x.lang]]]
        .map((r) => '<div class="cf"><b>' + r[0] + '</b><span>' + r[1] + '</span></div>').join('') + '</div></div>' +
      (like.length ? '<div class="sbox"><h2 class="benzer-h">Benzer İçerik</h2>' + A.rel(like) + '</div>' : '') +
      A.comments(key) + A.crumbs([['Diziler', 'diziler.html'], [x.t]]) + '</div>' + A.sidebar({ not: x }) + '</div>';
  }
  function bindDizi() {
    $$('.se-q').forEach((q) => {
      const t = () => { const s = q.parentNode; s.classList.toggle('closed'); q.setAttribute('aria-expanded', !s.classList.contains('closed')); };
      q.addEventListener('click', t); q.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } });
    });
    const sm = $('.smenu');
    if (sm) sm.addEventListener('click', (e) => {
      const b = e.target.closest('[data-stab]'); if (!b) return;
      $$('.smenu button').forEach((x) => x.classList.toggle('on', x === b));
      $$('.stabs ~ .tpane').forEach((p, i) => p.classList.toggle('on', i === +b.getAttribute('data-stab')));
    });
  }

  // ---------- bölüm ----------
  function bolum() {
    const x = D.get('dizi', A.qs('id') || 'dahmer'); if (!x) return notFound();
    const sn = Math.min(x.seasons.length, Math.max(1, +A.qs('s') || 1)), se = x.seasons[sn - 1];
    const en = Math.min(se.eps.length, Math.max(1, +A.qs('e') || 1)), e = se.eps[en - 1];
    const key = 'bolum:' + x.id + ':' + sn + ':' + en, sk = x.id + ':' + sn + ':' + en, seen = A.has('seen', sk);
    const flat = []; x.seasons.forEach((s) => s.eps.forEach((q) => flat.push([s.n, q.n])));
    const i = flat.findIndex((f) => f[0] === sn && f[1] === en), prev = flat[i - 1], next = flat[i + 1];
    const cmN = D.commentsFor(key).reduce((n, c) => n + 1 + c.kids.length, 0) + (A.store.get('cm', {})[key] || []).length;
    const title = x.t + ' ' + sn + '. Sezon ' + en + '. Bölüm';
    const side = '<aside class="sidebar"><a class="dprof" href="dizi.html?id=' + x.id + '"><img src="' + IMG('p-' + x.id) + '" alt=""><div><b>' + esc(x.t) + '</b><small>' + x.seasons.length + ' Sezon · ' + x.epCount + ' Bölüm</small></div></a>' +
      '<div class="other"><div class="h">Diğer Bölümler · ' + sn + '. Sezon</div>' + se.eps.map((q) => '<a href="' + A.epHref(x, sn, q.n) + '"' + (q.n === en ? ' class="on" aria-current="page"' : '') + '><span>' + q.n + '. Bölüm</span><span class="d">' + A.fmtDate(q.ago) + '</span></a>').join('') + '</div>' +
      '<a class="robot" href="robot.html" style="margin-top:12px">' + IC('robot') + ' Film ve Dizi Robotu</a></aside>';
    return '<div class="module"><div class="content single">' +
      '<div class="blm"><h1 title="' + esc(title) + '">' + esc(x.t) + ' <span style="color:var(--red)">' + sn + '. Sezon ' + en + '. Bölüm</span></h1><div class="x">' +
      '<button type="button" data-seen' + (seen ? ' class="on"' : '') + '>' + IC(seen ? 'check' : 'eye') + ' ' + (seen ? 'İzlendi' : 'İzledim') + '</button><span>' + IC('calendar') + ' ' + A.fmtDate(e.ago) + '</span><a href="#yorumlar">' + IC('comment') + ' ' + cmN + '</a></div></div>' +
      '<div class="player"><img src="' + IMG(e.img) + '" alt="' + esc(title) + '"><button class="play" type="button" aria-label="Oynat">' + IC('play') + '</button>' +
      '<div class="msg"><div><b>' + esc(title) + '</b><br>Bu bir şablon demosudur. Oynatıcı alanına kendi video kaynağınızı bağlayabilirsiniz.</div></div></div>' +
      '<div class="control"><span class="dilx ' + x.lang + '">' + A.LANG[x.lang] + '</span><div class="ep-nav">' +
      '<a' + (prev ? ' href="' + A.epHref(x, prev[0], prev[1]) + '"' : ' class="off" aria-disabled="true"') + '>' + IC('left') + ' Önceki Bölüm</a>' +
      '<a' + (next ? ' href="' + A.epHref(x, next[0], next[1]) + '"' : ' class="off" aria-disabled="true"') + '>Sonraki Bölüm ' + IC('right') + '</a></div></div>' +
      '<div class="sbox"><div class="desc"><p>' + esc(A.desc(x)) + '</p></div></div>' +
      A.comments(key) + A.crumbs([['Diziler', 'diziler.html'], [x.t, 'dizi.html?id=' + x.id], [sn + '. Sezon ' + en + '. Bölüm']]) + '</div>' + side + '</div>';
  }

  // ---------- imdb ----------
  function imdb() {
    const col = (t, list) => '<div><div class="ttl">' + t + '</div>' + list.map(A.top).join('') + '</div>';
    return '<div class="module"><div class="content"><div class="imdb-h"><h1>IMDb En İyi <span>250</span></h1></div><div class="imdb-cols">' +
      col('Filmler', D.films.slice().sort(byImdb).slice(0, 15)) + col('Diziler', D.series.slice().sort(byImdb).slice(0, 15)) + '</div></div></div>';
  }

  // ---------- robot ----------
  function robot() {
    const sel = (n, label, opts) => '<div class="fld"><label for="f-' + n + '">' + label + '</label><select class="inp" id="f-' + n + '" name="' + n + '">' + opts.map((o) => '<option value="' + o[0] + '">' + o[1] + '</option>').join('') + '</select></div>';
    const years = [['', 'Tümü'], ['2020', '2020 ve sonrası'], ['2010', '2010 – 2019'], ['2000', '2000 – 2009']];
    return '<div class="module"><div class="content"><div class="page-h"><h1>Film ve Dizi Robotu</h1><p>Kriterlerini seç, robot senin için uygun yapımları listelesin.</p></div>' +
      '<form class="filters" id="rb">' +
      sel('tip', 'İçerik', [['', 'Film & Dizi'], ['film', 'Film'], ['dizi', 'Dizi']]) +
      sel('tur', 'Tür', [['', 'Tüm Türler']].concat(D.GENRES.map((g) => [g, g]))) +
      sel('dil', 'Dil', [['', 'Tüm Diller'], ['yerli', 'Yerli Film'], ['multi', 'Dublaj & Altyazı'], ['sub', 'Türkçe Altyazı']]) +
      sel('yil', 'Yıl', years) +
      sel('imdb', 'IMDb', [['0', 'Tümü'], ['6', '6+'], ['7', '7+'], ['8', '8+'], ['9', '9+']]) +
      sel('sira', 'Sıralama', [['imdb', 'IMDb Puanı'], ['yeni', 'En Yeni'], ['pop', 'En Popüler'], ['yil', 'Yayın Yılı']]) +
      '<div class="fld"><label>&nbsp;</label><button class="btn" type="button" data-lucky style="width:100%;height:40px">' + IC('shuffle') + ' Bana Bir Şey Seç</button></div>' +
      '<div class="fld"><label>&nbsp;</label><button class="btn gray" type="reset" style="width:100%;height:40px">Temizle</button></div>' +
      '</form><div class="sec-h" style="padding-top:0"><h2 id="rb-n">Sonuçlar</h2></div><div class="items" id="rb-out"></div></div>' + A.sidebar() + '</div>';
  }
  function bindRobot() {
    const f = $('#rb'), out = $('#rb-out'), n = $('#rb-n');
    let last = [];
    function run() {
      const v = Object.fromEntries(new FormData(f).entries());
      last = D.all.filter((x) => (!v.tip || x.type === v.tip) && (!v.tur || x.g.indexOf(v.tur) > -1) && (!v.dil || x.lang === v.dil) &&
        (!v.yil || (v.yil === '2020' ? x.y >= 2020 : x.y >= +v.yil && x.y < +v.yil + 10)) && x.imdb >= +v.imdb);
      const s = { imdb: byImdb, yeni: byAgo, pop: byViews, yil: (a, b) => b.y - a.y }[v.sira];
      last.sort(s);
      n.textContent = 'Sonuçlar (' + last.length + ')';
      out.innerHTML = last.length ? last.map((x) => A.card(x, 'c4')).join('') : '<div class="empty" style="width:100%">Bu kriterlere uyan içerik bulunamadı. Filtreleri genişletmeyi deneyin.</div>';
    }
    f.addEventListener('change', run); f.addEventListener('reset', () => setTimeout(run, 0));
    $('[data-lucky]').addEventListener('click', () => { if (!last.length) { A.toast('Önce filtreleri genişletin'); return; } location.href = A.href(last[Math.floor(Math.random() * last.length)]); });
    run();
  }

  // ---------- formlar ----------
  function fld(n, label, input, err) { return '<div class="fld"><label for="f-' + n + '">' + label + '</label>' + input + '<div class="err">' + err + '</div></div>'; }
  function iletisim() {
    return '<div class="module"><div class="content"><div class="page-h"><h1>İletişim</h1><p>Öneri, hata bildirimi veya iş birliği için formu doldurun. (Demo form — mesajlar bir sunucuya gönderilmez.)</p></div>' +
      '<form class="formbox" id="cf" novalidate><div class="two">' +
      fld('ad', 'Adınız', '<input class="inp" id="f-ad" name="ad" autocomplete="name" required minlength="2">', 'Lütfen adınızı yazın.') +
      fld('mail', 'E-posta', '<input class="inp" id="f-mail" name="mail" type="email" autocomplete="email" required>', 'Geçerli bir e-posta adresi girin.') + '</div>' +
      fld('konu', 'Konu', '<select class="inp" id="f-konu" name="konu" required><option value="">Seçiniz</option><option>Öneri</option><option>Hata Bildirimi</option><option>Telif / İçerik</option><option>Reklam & İş Birliği</option></select>', 'Bir konu seçin.') +
      fld('msg', 'Mesajınız', '<textarea class="inp" id="f-msg" name="msg" required minlength="10"></textarea>', 'Mesaj en az 10 karakter olmalı.') +
      '<button class="btn" type="submit">Gönder</button></form></div>' + A.sidebar() + '</div>';
  }
  function kayit() {
    return '<div class="module"><div class="content"><div class="page-h"><h1>Yeni Hesap Oluştur</h1><p>Favorilerini, izleme listeni ve yorumlarını kaydetmek için ücretsiz hesap oluştur. (Demo — veriler yalnızca tarayıcında saklanır.)</p></div>' +
      '<form class="formbox" id="rf" novalidate>' +
      fld('u', 'Kullanıcı Adı', '<input class="inp" id="f-u" name="u" autocomplete="username" required minlength="3">', 'Kullanıcı adı en az 3 karakter olmalı.') +
      fld('mail', 'E-posta', '<input class="inp" id="f-mail" name="mail" type="email" autocomplete="email" required>', 'Geçerli bir e-posta adresi girin.') +
      '<div class="two">' + fld('p', 'Şifre', '<input class="inp" id="f-p" name="p" type="password" autocomplete="new-password" required minlength="6">', 'Şifre en az 6 karakter olmalı.') +
      fld('p2', 'Şifre Tekrar', '<input class="inp" id="f-p2" name="p2" type="password" autocomplete="new-password" required>', 'Şifreler eşleşmiyor.') + '</div>' +
      '<div class="fld"><label class="chk" style="display:flex;gap:8px;font-weight:400"><input type="checkbox" name="ok" required> Kullanım koşullarını okudum ve kabul ediyorum.</label><div class="err">Devam etmek için onaylayın.</div></div>' +
      '<button class="btn" type="submit">Hesap Oluştur</button> <a href="#" data-login style="margin-left:12px;font-size:13px;color:var(--red)">Zaten hesabım var</a></form></div>' + A.sidebar() + '</div>';
  }
  function validate(f, extra) {
    let ok = true;
    $$('.fld', f).forEach((d) => {
      const el = $('input,select,textarea', d); if (!el) return;
      let bad = !el.checkValidity();
      if (extra) bad = extra(el, bad);
      d.classList.toggle('bad', bad); if (bad && ok) { el.focus(); ok = false; }
    });
    return ok;
  }
  function bindForms() {
    const cf = $('#cf');
    if (cf) cf.addEventListener('submit', (e) => { e.preventDefault(); if (validate(cf)) { cf.reset(); A.toast('Mesajınız alındı, teşekkürler!'); } });
    const rf = $('#rf');
    if (rf) rf.addEventListener('submit', (e) => {
      e.preventDefault();
      if (validate(rf, (el, bad) => el.name === 'p2' ? el.value !== rf.p.value || !el.value : bad)) A.login(rf.u.value.trim());
    });
    $$('.formbox .inp').forEach((el) => el.addEventListener('input', () => el.closest('.fld').classList.remove('bad')));
  }

  // ---------- profil ----------
  function profil() {
    const u = A.user();
    const get = (k) => A.store.get(k, []).map((s) => D.get(s.split(':')[0], s.split(':')[1])).filter(Boolean);
    const seen = A.store.get('seen', []).map((s) => { const p = s.split(':'), x = D.get('dizi', p[0]); if (!x) return null; const se = x.seasons[p[1] - 1]; return se && se.eps[p[2] - 1] ? { s: x, se: +p[1], e: se.eps[p[2] - 1] } : null; }).filter(Boolean);
    const tabs = [['fav', 'Favoriler', get('fav').map((x) => A.card(x, 'c4'))], ['wl', 'İzleme Listesi', get('wl').map((x) => A.card(x, 'c4'))], ['seen', 'İzlenen Bölümler', seen.map((x) => A.epCard(x, 'c3'))]];
    const h = (location.hash || '#fav').slice(1), ti = Math.max(0, tabs.findIndex((t) => t[0] === h));
    return '<div class="module"><div class="content"><div class="page-h"><h1>' + (u ? esc(u.name) + ' · Hesabım' : 'Hesabım') + '</h1><p>' + (u ? 'Listelerin bu tarayıcıda saklanır.' : 'Giriş yapmadan da listeler bu tarayıcıda tutulur. <a href="#" data-login style="color:var(--red)">Giriş yap</a>') + '</p></div>' +
      '<div class="stabs" style="padding:0 10px 10px"><div class="smenu" style="margin:0">' + tabs.map((t, i) => '<button type="button" data-ptab="' + i + '"' + (i === ti ? ' class="on"' : '') + '>' + t[1] + ' (' + t[2].length + ')</button>').join('') + '</div></div>' +
      tabs.map((t, i) => '<div class="tpane ptab' + (i === ti ? ' on' : '') + '">' + (t[2].length ? '<div class="items">' + t[2].join('') + '</div>' : '<div class="empty">Bu liste henüz boş.</div>') + '</div>').join('') +
      '</div>' + A.sidebar() + '</div>';
  }
  function bindProfil() {
    const sm = $('.smenu'); if (!sm) return;
    sm.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ptab]'); if (!b) return;
      $$('.smenu button').forEach((x) => x.classList.toggle('on', x === b));
      $$('.ptab').forEach((p, i) => p.classList.toggle('on', i === +b.getAttribute('data-ptab')));
    });
  }

  // ---------- yönlendirici ----------
  function view() {
    const g = A.qs('g'), q = (A.qs('q') || '').trim(), tip = A.qs('tip');
    switch (page) {
      case 'home': return home();
      case 'filmler': return listing('Filmler', D.films.slice().sort(byAgo));
      case 'diziler': return listing('Diziler', D.series.slice().sort(byAgo));
      case 'bolumler': return listing('Yeni Bölümler', D.episodes, { ep: true, per: 15 });
      case 'populer': return listing(tip === 'film' ? 'Popüler Filmler' : tip === 'dizi' ? 'Popüler Diziler' : 'Popüler', (tip === 'film' ? D.films : tip === 'dizi' ? D.series : D.all).slice().sort(byViews));
      case 'seriler': return listing('Seriler', D.boxsets);
      case 'seri': { const b = D.boxsets.find((x) => x.id === A.qs('id')); return b ? listing(esc(b.t), b.items.map((id) => D.get('film', id)), { intro: '<p style="padding:0 10px 6px 23px;color:var(--tx3);font-size:13px">' + b.items.length + ' Film · BoxSet</p>' }) : notFound(); }
      case 'tur': { const ok = D.GENRES.indexOf(g) > -1; return ok ? listing(g + ' Filmleri ve Dizileri', D.all.filter((x) => x.g.indexOf(g) > -1).sort(byImdb), { genre: g, empty: 'Bu türde henüz içerik yok.' }) : notFound(); }
      case 'arama': return listing(q ? '“' + esc(q) + '” için sonuçlar' : 'Arama', q ? A.find(q) : [], { empty: q ? 'Aramanızla eşleşen içerik bulunamadı.' : 'Aramak için yukarıdaki kutuya bir film veya dizi adı yazın.' });
      case 'imdb': return imdb();
      case 'film': return film();
      case 'dizi': return dizi();
      case 'bolum': return bolum();
      case 'robot': return robot();
      case 'iletisim': return iletisim();
      case 'kayit': return kayit();
      case 'profil': return profil();
      default: return notFound();
    }
  }
  function bindView() {
    const rr = rerender;
    if (page === 'home') bindHome();
    if (page === 'film' || page === 'dizi') { const x = D.get(page, A.qs('id') || (page === 'film' ? 'dune2' : 'dahmer')); if (x) { bindToggles(page + ':' + x.id, rr); $$('[data-trailer]').forEach((b) => b.addEventListener('click', () => A.trailer(x))); } }
    if (page === 'dizi') bindDizi();
    if (page === 'bolum') { const s = $('[data-seen]'); if (s) s.addEventListener('click', () => { const sk = (A.qs('id') || 'dahmer') + ':' + (+A.qs('s') || 1) + ':' + (+A.qs('e') || 1); A.toast(A.toggleIn('seen', sk) ? 'İzlendi olarak işaretlendi' : 'İşaret kaldırıldı'); rr(); }); }
    if (page === 'robot') bindRobot();
    if (page === 'profil') bindProfil();
    bindPlayer(); A.bindRel(document); A.bindRating(document, rr); A.bindComments(document, rr); bindForms();
  }
  function rerender() {
    const y = window.scrollY, m = $('#main');
    m.innerHTML = view(); bindView(); window.scrollTo(0, y);
  }

  // ---------- başlat ----------
  A.layout(NAVMAP[page] || '', view());
  A.bindGlobal(); bindView();
  const titles = { home: 'Sinematik — Film & Dizi Arşivi', '404': 'Sayfa Bulunamadı — Sinematik' };
  const h1 = $('#main h1');
  document.title = titles[page] || ((h1 ? h1.textContent.trim() : 'Sinematik') + ' — Sinematik');
  if (window.I18N && I18N.ready) I18N.ready();
})();
