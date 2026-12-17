<div align="center">

<img src="screenshots/tr/home.jpg" alt="Sinematik HTML Template" width="100%">

# Sinematik — HTML Template

Sabit genişlikli kutu düzenine sahip, koyu temalı bir film ve dizi arşivi için hazırlanmış, saf HTML, CSS ve JavaScript ile yazılmış responsive arayüz şablonu.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Template](https://img.shields.io/badge/t%C3%BCr-HTML%20template-111111?style=flat-square)
![Bağımlılık yok](https://img.shields.io/badge/ba%C4%9F%C4%B1ml%C4%B1l%C4%B1k-yok-111111?style=flat-square)
![Lisans](https://img.shields.io/badge/lisans-MIT-111111?style=flat-square)

**[Canlı önizleme](https://canmedet.github.io/ssetfilmizlee-template/)**

**Türkçe** · [English](README.en.md)

</div>

---

> [!IMPORTANT]
> **Bu proje bir uygulama değil, bir arayüz şablonudur.**
> Backend, veritabanı, kullanıcı hesabı ya da gerçek video yayını içermez. Sayfalardaki tüm içerik örnek veridir ve etkileşimler yalnızca arayüzü göstermek amacıyla tarayıcı içinde taklit edilir. Oynatıcı alanı bir yer tutucudur. Kendi projeniz için bir başlangıç noktası olarak kullanılmak üzere hazırlanmıştır.

## Hakkında

Bu şablon, ortalanmış 1000 px'lik bir kutu, üst menü, afiş ızgaraları ve sağ kenar çubuğundan oluşan klasik film ve dizi arşivi düzenini masaüstü ve mobil uyumlu statik sayfalar olarak sunar.

Şablonda neler var:

- Bir film ve dizi arşivinde ihtiyaç duyulan ekranları kapsayan **18 statik HTML sayfası**
- Ortak bir stil dosyası ve tekrar kullanılabilir arayüz bileşenleri
- İki dil: Türkçe (varsayılan) ve İngilizce — footer / mobil menüdeki dil seçici veya `?lang=en` parametresi
- Masaüstü, tablet ve mobil uyumlu düzen (mobilde açılır menü ve arama çubuğu)
- Arayüzün nasıl çalışacağını gösteren örnek veri ve JavaScript etkileşimleri

Şablonda neler yok:

- Sunucu, API veya veritabanı
- Gerçek kayıt, giriş ve kimlik doğrulama
- Video oynatma (oynatıcı alanı yalnızca arayüzdür)
- Harici kaynak: ikonlar satır içi SVG, yazı tipleri sistem fontlarıdır

## Ekran görüntüleri

| Film detayı | Dizi detayı |
|:---:|:---:|
| ![Film detayı](screenshots/tr/film.jpg) | ![Dizi detayı](screenshots/tr/series.jpg) |
| **Bölüm sayfası** | **IMDb En İyiler** |
| ![Bölüm sayfası](screenshots/tr/episode.jpg) | ![IMDb En İyiler](screenshots/tr/imdb.jpg) |
| **Filmler** | **Film ve Dizi Robotu** |
| ![Filmler](screenshots/tr/movies.jpg) | ![Film ve Dizi Robotu](screenshots/tr/robot.jpg) |

<div align="center">
<img src="screenshots/tr/signin.jpg" alt="Giriş penceresi" width="720">
<br><br>
<img src="screenshots/tr/mobile.jpg" alt="Mobil görünüm" width="720">
</div>

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Ana sayfa | `index.html` | Öne çıkanlar slaytı, yeni filmler, yeni bölümler, son eklenen diziler, popüler listeler (sekmeli), tür listesi |
| Filmler / Diziler | `filmler.html`, `diziler.html` | Afiş ızgarası, sayfalama, kenar çubuğu |
| Bölümler | `bolumler.html` | Son eklenen bölümler |
| IMDb En İyiler | `imdb.html` | Film ve dizi sıralama listeleri |
| Popüler | `populer.html` | İzlenmeye göre sıralama (`?tip=film` / `?tip=dizi`) |
| Seriler | `seriler.html`, `seri.html` | Film serileri (BoxSet) ve seri detayı |
| Tür | `tur.html` | Türe göre filmler ve diziler (`?g=Korku`) |
| Arama | `arama.html` | Arama sonuçları (`?q=...`) |
| Film detayı | `film.html` | Oynatıcı alanı, dil etiketi, favori / izleme listesi, fragman, künye, puanlama, benzer içerik, yorumlar |
| Dizi detayı | `dizi.html` | Sezon / bölüm listesi (açılır), bilgi sekmesi, benzer içerik, yorumlar |
| Bölüm sayfası | `bolum.html` | Oynatıcı alanı, önceki / sonraki bölüm, izledim işareti, diğer bölümler |
| Film ve Dizi Robotu | `robot.html` | Tür, dil, yıl ve IMDb filtreleri, sıralama, rastgele seçim |
| İletişim | `iletisim.html` | Form doğrulama |
| Kayıt | `kayit.html` | Üyelik formu |
| Hesabım | `profil.html` | Favoriler, izleme listesi, izlenen bölümler |
| Hata sayfası | `404.html` | Sayfa bulunamadı |

## Arayüz bileşenleri

Sayfalarda kullanılan bileşenler `css/style.css` ve `js/app.js` içinde ortak olarak tanımlıdır:

- Üst menü (canlı arama önerileri, kullanıcı menüsü), gezinme çubuğu ve footer
- Öne çıkanlar slaytı (otomatik geçiş, noktalar, dokunmatik kaydırma)
- IMDb rozetli afiş kartları, bölüm kartları, sıralama listesi satırları
- Kenar çubuğu: film robotu, rastgele film / dizi, "İlginizi Çekebilir", türler
- Sekmeler, sayfalama, sezon akordeonu, yatay kaydırmalı benzer içerik
- 10 yıldızlı puanlama, favori ve izleme listesi düğmeleri, ipuçları (tooltip)
- Yorumlar (spoiler gizleme, yanıt, rol etiketleri), giriş penceresi, bildirim (toast)

## Kullanım

Kurulum gerektirmez; `index.html` dosyası doğrudan tarayıcıda açılabilir.

```bash
git clone https://github.com/canmedet/ssetfilmizlee-template.git
cd ssetfilmizlee-template
```

Yerel sunucu ile çalıştırmak için:

```bash
python -m http.server 8080
```

Proje göreceli yollar kullandığı için GitHub Pages veya herhangi bir statik barındırma hizmetinde ek ayar olmadan yayınlanabilir.

## Kendi projenize uyarlama

| Ne değiştirilecek | Nerede |
|---|---|
| Örnek film, dizi, bölüm, seri ve yorum verileri | `js/data.js` |
| Marka adı ve logo | `js/app.js` → `LOGO`, `js/icons.js` → `logo` |
| Renkler ve ölçüler | `css/style.css` başındaki değişkenler (`--red`, `--orange`, `--box`, `--w`) |
| Menü öğeleri | `js/app.js` → `NAV` |
| Header, footer, kenar çubuğu ve ortak bileşenler | `js/app.js` |
| Çeviriler | `js/lang-en.js` (birebir metinler + kalıp kuralları); yeni dil için aynı yapıda `lang-xx.js` ekleyin |
| Sayfa çizimleri ve sayfaya özel davranışlar | `js/pages.js` |

Gerçek bir ürüne dönüştürmek için örnek verinin bir API ile, tarayıcı depolamasının bir backend ile, `.player` alanının da bir `<video>` elemanı veya lisanslı bir oynatıcıyla değiştirilmesi gerekir.

> Kullanıcı işlemleri (giriş, favoriler, izleme listesi, puanlar, yorumlar, izlenen bölümler, dil) yalnızca `localStorage` üzerinde `snm_` önekiyle saklanır.

## Proje yapısı

```
ssetfilmizlee-template/
├── *.html                 Şablon sayfaları
├── css/style.css          Tasarım değişkenleri, bileşenler, responsive kurallar
├── js/
│   ├── icons.js           SVG ikon seti
│   ├── data.js            Örnek içerik verisi
│   ├── i18n.js            Hafif çeviri katmanı (dil seçimi)
│   ├── lang-en.js         İngilizce sözlük
│   ├── app.js             Ortak bileşenler, header, footer, kenar çubuğu, modallar
│   └── pages.js           Sayfa çizimleri ve sayfaya özel scriptler
├── assets/img/            Örnek görseller
└── screenshots/           README görselleri
```

## Tarayıcı desteği

Chrome, Edge, Safari ve Firefox'un güncel sürümleri; mobilde iOS Safari ve Android Chrome.

## Lisans

Kod [MIT lisansı](LICENSE) ile dağıtılmaktadır.

## Yasal uyarı

Bu şablon eğitim ve portfolyo amaçlıdır. Örnek olarak kullanılan afiş, görsel ve içerik adları ilgili hak sahiplerine aittir. Şablon kendi projenizde kullanılacaksa bu görsellerin kendi içeriklerinizle değiştirilmesi ve yalnızca yayın hakkına sahip olduğunuz içeriklerin kullanılması gerekir.
