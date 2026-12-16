/* Sinematik — English dictionary (Turkish → English). Loaded after i18n.js */
(function () {
  'use strict';
  const I = window.I18N; if (!I || I.lang !== 'en' || I.base === 'en') return;
  Object.assign(I.dict, {
    // menü & düzen
    "İçeriğe geç": "Skip to content", "Menü": "Menu", "Mobil menü": "Mobile menu", "Ana menü": "Main menu", "Ara": "Search",
    "Sinematik ana sayfa": "Sinematik home", "Ana Sayfa": "Home", "Filmler": "Movies", "Diziler": "Series", "Bölümler": "Episodes",
    "IMDb En İyiler": "IMDb Top Rated", "Popüler": "Popular", "Seriler": "Collections", "İletişim": "Contact", "Hesap": "Account", "Dil": "Language",
    "Giriş Yap": "Sign In", "Giriş yap": "Sign in", "Giriş Yapın": "Sign In", "Hesabım": "My Account", "Çıkış / Hesap": "Account / Sign out", "Çıkış Yap": "Sign Out",
    "Favorilerim": "My Favorites", "İzleme Listem": "My Watchlist", "Yeni Hesap Oluştur": "Create New Account", "Yukarı çık": "Back to top", "Kapat": "Close",
    "Film & Dizi adı ile Arama Yapın": "Search by movie or series title", "Sonuç bulunamadı.": "No results found.",
    "Film Robotu": "Movie Robot", "© 2026 Sinematik · Demo şablon": "© 2026 Sinematik · Demo template", "Demo şablon": "Demo template",
    ", film ve dizi arşivleri için hazırlanmış açık kaynak bir HTML şablonudur. Afiş ızgaraları, bölüm listeleri, IMDb sıralamaları, tür sayfaları, yorumlar ve film robotu gibi bölümlerin tamamı saf HTML, CSS ve JavaScript ile yazılmıştır; herhangi bir kütüphane ya da sunucu gerektirmez. Bu sayfadaki içerikler yalnızca tanıtım amaçlı örnek verilerdir ve gerçek bir yayın hizmeti sunulmaz.":
      " is an open-source HTML template for movie and TV archives. Poster grids, episode lists, IMDb rankings, genre pages, comments and the movie robot are all written in plain HTML, CSS and JavaScript — no libraries or server required. All content on this page is sample data for demonstration only; no real streaming service is provided.",
    "Sinematik — Film & Dizi Arşivi": "Sinematik — Movie & TV Archive", "Sayfa Bulunamadı": "Page Not Found",
    // ana sayfa
    "Öne çıkanlar": "Featured", "Yeni Filmler": "New Movies", "Yeni Bölümler": "New Episodes", "Son Eklenen Diziler": "Recently Added Series", "Hepsini Gör": "See All",
    "Popüler Filmler": "Popular Movies", "Popüler Diziler": "Popular Series", "En Çok İzlenen": "Most Watched",
    "Tüm Popüler Filmler İçin Tıkla": "Click for All Popular Movies", "Tüm Popüler Diziler İçin Tıkla": "Click for All Popular Series", "Tüm Listeyi Görmek İçin Tıkla": "Click to See the Full List",
    "Film & Dizi Türleri": "Movie & Series Genres", "Türler": "Genres", "BoxSet": "BoxSet",
    // dil etiketleri
    "Yerli Film": "Local Film", "Dublaj & Altyazı": "Dubbed & Subtitled", "Türkçe Altyazı": "Turkish Subtitles", "Yerli": "Local", "Dublaj": "Dubbed", "Altyazı": "Subtitled",
    // türler
    "Aile": "Family", "Aksiyon": "Action", "Animasyon": "Animation", "Belgesel": "Documentary", "Bilim-Kurgu": "Sci-Fi", "Biyografi": "Biography", "Dini": "Religious",
    "Dram": "Drama", "Fantastik": "Fantasy", "Gençlik": "Teen", "Gerilim": "Thriller", "Gizem": "Mystery", "Komedi": "Comedy", "Korku": "Horror", "Macera": "Adventure",
    "Mini Dizi": "Miniseries", "Müzik": "Music", "Program": "TV Show", "Romantik": "Romance", "Savaş": "War", "Spor": "Sports", "Suç": "Crime", "Tarih": "History", "Western": "Western",
    // ülkeler
    "ABD": "USA", "İngiltere": "UK", "Türkiye": "Turkey", "Güney Kore": "South Korea", "Almanya": "Germany", "İspanya": "Spain", "Kanada": "Canada", "Norveç": "Norway",
    // kenar çubuğu
    "Film ve Dizi Robotu": "Movie & Series Robot", "Rastgele Film": "Random Movie", "Rastgele Dizi": "Random Series", "İlginizi Çekebilir": "You May Like",
    // sayfalama
    "Önceki": "Previous", "Sonraki": "Next", "Son Sayfa": "Last Page",
    // detay
    "Oynat": "Play", "Favori": "Favorite", "İzleme listesi": "Watchlist", "Fragman": "Trailer", "Fragmanı izle": "Watch trailer", "— Fragman": "— Trailer",
    "Favorilere Ekle": "Add to Favorites", "Favorilerden Çıkar": "Remove from Favorites", "İzleme Listesine Ekle": "Add to Watchlist", "İzleme Listesinden Çıkar": "Remove from Watchlist",
    "Bu bir şablon demosudur. Oynatıcı alanına kendi video kaynağınızı bağlayabilirsiniz.": "This is a template demo. Connect your own video source to the player area.",
    "Bu bir şablon demosudur. Fragman bağlantısını js/data.js içinden ekleyebilirsiniz.": "This is a template demo. You can add the trailer link in js/data.js.",
    "Puan ver": "Rate", "Benzer İçerik": "Similar Titles", "Geri": "Back", "İleri": "Forward", "Breadcrumb": "Breadcrumb",
    "Orijinal Adı": "Original Title", "Yayın Tarihi": "Release Date", "IMDb Puanı": "IMDb Rating", "Yönetmen": "Director", "Ülke": "Country", "Süre": "Runtime",
    "Görüntülenme": "Views", "İlk Yayın": "First Aired", "Kanal": "Network", "Yaratıcı": "Creator", "Sezon / Bölüm": "Seasons / Episodes", "Bilgi": "Info",
    "İzledim": "Mark watched", "İzlendi": "Watched", "Önceki Bölüm": "Previous Episode", "Sonraki Bölüm": "Next Episode",
    // yorumlar
    "Yorum yapabilmek için": "You must", "giriş yapmalısınız": "sign in to comment", "Yorumunuzu yazın…": "Write your comment…", "Spoiler içeriyor": "Contains spoilers",
    "Yorum Gönder": "Post Comment", "Yanıtla": "Reply", "Üye": "Member", "Yönetici": "Admin", "Spoiler — görmek için tıklayın": "Spoiler — click to reveal",
    "Az önce": "Just now", "Bugün": "Today", "Dün": "Yesterday",
    // modallar
    "Kullanıcı Adı": "Username", "Şifreniz": "Password", "Beni Hatırla": "Remember Me", "Şifremi Unuttum!": "Forgot my password!",
    // robot
    "Kriterlerini seç, robot senin için uygun yapımları listelesin.": "Pick your criteria and the robot will list matching titles for you.",
    "İçerik": "Content", "Film & Dizi": "Movies & Series", "Film": "Movie", "Dizi": "Series", "Tür": "Genre", "Tüm Türler": "All Genres", "Tüm Diller": "All Languages",
    "Yıl": "Year", "Tümü": "All", "Sıralama": "Sort by", "En Yeni": "Newest", "En Popüler": "Most Popular", "Yayın Yılı": "Release Year",
    "Bana Bir Şey Seç": "Pick Something for Me", "Temizle": "Reset", "Sonuçlar": "Results",
    "Bu kriterlere uyan içerik bulunamadı. Filtreleri genişletmeyi deneyin.": "No titles match these criteria. Try widening the filters.",
    // listeler
    "Gösterilecek içerik bulunamadı.": "Nothing to show.", "Bu türde henüz içerik yok.": "No titles in this genre yet.", "Arama": "Search",
    "Aramanızla eşleşen içerik bulunamadı.": "Nothing matched your search.", "Aramak için yukarıdaki kutuya bir film veya dizi adı yazın.": "Type a movie or series title in the box above to search.",
    "Aradığınız içerik bulunamadı.": "The content you are looking for could not be found.", "Ana Sayfaya Dön": "Back to Home",
    "Dune Serisi": "Dune Collection", "Karayip Korsanları Serisi": "Pirates of the Caribbean Collection", "Christopher Nolan Seçkisi": "Christopher Nolan Picks",
    "Korku Gecesi Paketi": "Horror Night Pack", "Denis Villeneuve Filmleri": "Denis Villeneuve Films", "Sinematik Orijinal": "Sinematik Originals",
    // formlar
    "Öneri, hata bildirimi veya iş birliği için formu doldurun. (Demo form — mesajlar bir sunucuya gönderilmez.)": "Fill in the form for suggestions, bug reports or partnerships. (Demo form — messages are not sent to a server.)",
    "Adınız": "Your Name", "E-posta": "Email", "Konu": "Subject", "Seçiniz": "Select", "Öneri": "Suggestion", "Hata Bildirimi": "Bug Report", "Telif / İçerik": "Copyright / Content",
    "Reklam & İş Birliği": "Ads & Partnerships", "Mesajınız": "Your Message", "Gönder": "Send",
    "Lütfen adınızı yazın.": "Please enter your name.", "Geçerli bir e-posta adresi girin.": "Enter a valid email address.", "Bir konu seçin.": "Choose a subject.",
    "Mesaj en az 10 karakter olmalı.": "Message must be at least 10 characters.",
    "Favorilerini, izleme listeni ve yorumlarını kaydetmek için ücretsiz hesap oluştur. (Demo — veriler yalnızca tarayıcında saklanır.)": "Create a free account to save your favorites, watchlist and comments. (Demo — data is stored only in your browser.)",
    "Şifre": "Password", "Şifre Tekrar": "Repeat Password", "Kullanıcı adı en az 3 karakter olmalı.": "Username must be at least 3 characters.",
    "Şifre en az 6 karakter olmalı.": "Password must be at least 6 characters.", "Şifreler eşleşmiyor.": "Passwords do not match.",
    "Kullanım koşullarını okudum ve kabul ediyorum.": "I have read and accept the terms of use.", "Devam etmek için onaylayın.": "Please confirm to continue.",
    "Hesap Oluştur": "Create Account", "Zaten hesabım var": "I already have an account",
    // profil
    "Listelerin bu tarayıcıda saklanır.": "Your lists are stored in this browser.", "Giriş yapmadan da listeler bu tarayıcıda tutulur.": "Lists are kept in this browser even without signing in.",
    "Favoriler": "Favorites", "İzleme Listesi": "Watchlist", "İzlenen Bölümler": "Watched Episodes", "Bu liste henüz boş.": "This list is empty.",
    // bildirimler
    "Yorum en az 3 karakter olmalı": "Comment must be at least 3 characters", "Yorumunuz eklendi": "Your comment was added",
    "Kullanıcı adı en az 3 karakter olmalı": "Username must be at least 3 characters", "Şifre en az 4 karakter olmalı": "Password must be at least 4 characters",
    "Demo: şifre sıfırlama bağlantısı gönderildi": "Demo: password reset link sent", "Favorilere eklendi": "Added to favorites", "Favorilerden çıkarıldı": "Removed from favorites",
    "İzleme listesine eklendi": "Added to watchlist", "İzleme listesinden çıkarıldı": "Removed from watchlist", "İzlendi olarak işaretlendi": "Marked as watched",
    "İşaret kaldırıldı": "Mark removed", "Mesajınız alındı, teşekkürler!": "Message received, thank you!", "Önce filtreleri genişletin": "Widen the filters first",
    "Yorumunuz için teşekkürler, iyi seyirler!": "Thanks for your comment, enjoy the show!"
  });
  const t = (s) => I.t(s);
  const plural = (n, one, many) => n + ' ' + (+n === 1 ? one : many);
  I.rules.push(
    [/^(.+) (\d+)\. Sezon (\d+)\. Bölüm$/, (m) => m[1] + ' Season ' + m[2] + ' Episode ' + m[3]],
    [/^(\d+)\. Sezon (\d+)\. Bölüm$/, 'Season $1 Episode $2'],
    [/^(\d+)\. Sezon$/, 'Season $1'],
    [/^(\d+)\. Bölüm$/, 'Episode $1'],
    [/^(\d+) Sezon$/, (m) => plural(m[1], 'Season', 'Seasons')],
    [/^(\d+) Bölüm$/, (m) => plural(m[1], 'Episode', 'Episodes')],
    [/^(\d+) Film$/, (m) => plural(m[1], 'Film', 'Films')],
    [/^(\d+) Dak\.$/, '$1 min'],
    [/^([\d.,]+) oy$/, '$1 votes'],
    [/^(\d+) dakika önce$/, (m) => plural(m[1], 'minute', 'minutes') + ' ago'],
    [/^(\d+) saat önce$/, (m) => plural(m[1], 'hour', 'hours') + ' ago'],
    [/^(\d+) gün önce$/, (m) => plural(m[1], 'day', 'days') + ' ago'],
    [/^(\d+) hafta önce$/, (m) => plural(m[1], 'week', 'weeks') + ' ago'],
    [/^(\d+) ay önce$/, (m) => plural(m[1], 'month', 'months') + ' ago'],
    [/^(\d+) yıl önce$/, (m) => plural(m[1], 'year', 'years') + ' ago'],
    [/^(\d+) ve sonrası$/, '$1 and later'],
    [/^(\d{4}) - (.+)$/, (m) => m[1] + ' - ' + t(m[2])],
    [/^Puanınız: (\d+)$/, 'Your rating: $1'],
    [/^Puanınız kaydedildi: (.+)$/, 'Your rating was saved: $1'],
    [/^Hoş geldin, (.+)$/, 'Welcome, $1'],
    [/^Tüm Sonuçlar \((\d+)\)$/, 'All Results ($1)'],
    [/^Diğer Bölümler$/, 'Other Episodes'],
    [/^IMDb En İyi$/, 'IMDb Top'],
    [/^IMDb En İyi (\d+)$/, 'IMDb Top $1'],
    [/^(.+) Filmleri ve Dizileri$/, (m) => t(m[1]) + ' Movies & Series'],
    [/^“(.+)” için sonuçlar$/, 'Results for “$1”'],
    [/^(.+) · Hesabım$/, '$1 · My Account'],
    [/^(.+) \((\d+)\)$/, (m) => { const r = t(m[1]); return r === m[1] ? m[0] : r + ' (' + m[2] + ')'; }]
  );
  I.dict['Yorumlar'] = 'Comments';
})();
