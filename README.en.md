<div align="center">

<img src="screenshots/en/home.jpg" alt="Sinematik HTML Template" width="100%">

# Sinematik — HTML Template

A responsive, dark-themed interface template for a movie and TV archive with a fixed-width boxed layout, written in plain HTML, CSS and JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Template](https://img.shields.io/badge/type-HTML%20template-111111?style=flat-square)
![No dependencies](https://img.shields.io/badge/dependencies-none-111111?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-111111?style=flat-square)

**[Live preview](https://canmedet.github.io/ssetfilmizlee-template/?lang=en)**

[Türkçe](README.md) · **English**

</div>

---

> [!IMPORTANT]
> **This project is an interface template, not an application.**
> It has no backend, database, user accounts or real video streaming. All content on the pages is sample data, and interactions are simulated in the browser only to demonstrate the interface. The player area is a placeholder. It is meant to be used as a starting point for your own project.

## About

This template presents the classic movie and TV archive layout — a centered 1000 px box, a top menu, poster grids and a right sidebar — as static pages that work on desktop and mobile.

What's included:

- **18 static HTML pages** covering the screens a movie and TV archive needs
- A shared stylesheet and reusable interface components
- Two languages: Turkish (default) and English — via the language switch in the footer / mobile menu or the `?lang=en` parameter
- Desktop, tablet and mobile layouts (slide-out menu and search bar on mobile)
- Sample data and JavaScript interactions that show how the interface is meant to work

What's not included:

- Server, API or database
- Real sign-up, sign-in or authentication
- Video playback (the player area is UI only)
- External resources: icons are inline SVG, fonts are system fonts

## Screenshots

| Movie detail | Series detail |
|:---:|:---:|
| ![Movie detail](screenshots/en/film.jpg) | ![Series detail](screenshots/en/series.jpg) |
| **Episode page** | **IMDb Top Rated** |
| ![Episode page](screenshots/en/episode.jpg) | ![IMDb Top Rated](screenshots/en/imdb.jpg) |
| **Movies** | **Movie & Series Robot** |
| ![Movies](screenshots/en/movies.jpg) | ![Movie & Series Robot](screenshots/en/robot.jpg) |

<div align="center">
<img src="screenshots/en/signin.jpg" alt="Sign-in dialog" width="720">
<br><br>
<img src="screenshots/en/mobile.jpg" alt="Mobile view" width="720">
</div>

## Pages

| Page | File | Content |
|---|---|---|
| Home | `index.html` | Featured slider, new movies, new episodes, recently added series, popular lists (tabbed), genre list |
| Movies / Series | `filmler.html`, `diziler.html` | Poster grid, pagination, sidebar |
| Episodes | `bolumler.html` | Recently added episodes |
| IMDb Top Rated | `imdb.html` | Movie and series ranking lists |
| Popular | `populer.html` | Sorted by views (`?tip=film` / `?tip=dizi`) |
| Collections | `seriler.html`, `seri.html` | Film collections (BoxSet) and collection detail |
| Genre | `tur.html` | Movies and series by genre (`?g=Korku`) |
| Search | `arama.html` | Search results (`?q=...`) |
| Movie detail | `film.html` | Player area, language badge, favorite / watchlist, trailer, details, rating, similar titles, comments |
| Series detail | `dizi.html` | Season / episode list (collapsible), info tab, similar titles, comments |
| Episode page | `bolum.html` | Player area, previous / next episode, watched mark, other episodes |
| Movie & Series Robot | `robot.html` | Genre, language, year and IMDb filters, sorting, random pick |
| Contact | `iletisim.html` | Form validation |
| Sign up | `kayit.html` | Registration form |
| My Account | `profil.html` | Favorites, watchlist, watched episodes |
| Error page | `404.html` | Page not found |

## Interface components

The components used across pages are defined in `css/style.css` and `js/app.js`:

- Top bar (live search suggestions, user menu), navigation bar and footer
- Featured slider (autoplay, dots, touch swipe)
- Poster cards with IMDb badges, episode cards, ranking rows
- Sidebar: movie robot, random movie / series, "You May Like", genres
- Tabs, pagination, season accordion, horizontally scrolling similar titles
- 10-star rating, favorite and watchlist buttons, tooltips
- Comments (spoiler blur, replies, role badges), sign-in dialog, toast notifications

## Usage

No installation needed; `index.html` can be opened directly in the browser.

```bash
git clone https://github.com/canmedet/ssetfilmizlee-template.git
cd ssetfilmizlee-template
```

To run with a local server:

```bash
python -m http.server 8080
```

Since the project uses relative paths, it can be published on GitHub Pages or any static host without extra configuration.

## Adapting it to your project

| What to change | Where |
|---|---|
| Sample movies, series, episodes, collections and comments | `js/data.js` |
| Brand name and logo | `js/app.js` → `LOGO`, `js/icons.js` → `logo` |
| Colors and sizes | Variables at the top of `css/style.css` (`--red`, `--orange`, `--box`, `--w`) |
| Menu items | `js/app.js` → `NAV` |
| Header, footer, sidebar and shared components | `js/app.js` |
| Translations | `js/lang-en.js` (exact strings + pattern rules); add a `lang-xx.js` with the same structure for a new language |
| Page rendering and page-specific behavior | `js/pages.js` |

To turn it into a real product, replace the sample data with an API, browser storage with a backend, and the `.player` area with a `<video>` element or a licensed player.

> User actions (sign-in, favorites, watchlist, ratings, comments, watched episodes, language) are stored only in `localStorage` with the `snm_` prefix.

## Project structure

```
ssetfilmizlee-template/
├── *.html                 Template pages
├── css/style.css          Design variables, components, responsive rules
├── js/
│   ├── icons.js           SVG icon set
│   ├── data.js            Sample content data
│   ├── i18n.js            Lightweight translation layer (language selection)
│   ├── lang-en.js         English dictionary
│   ├── app.js             Shared components, header, footer, sidebar, modals
│   └── pages.js           Page rendering and page-specific scripts
├── assets/img/            Sample images
└── screenshots/           README images
```

## Browser support

Current versions of Chrome, Edge, Safari and Firefox; iOS Safari and Android Chrome on mobile.

## License

The code is distributed under the [MIT license](LICENSE).

## Disclaimer

This template is intended for educational and portfolio purposes. The posters, images and titles used as samples belong to their respective owners. If you use the template in your own project, replace these images with your own content and only use content you have the rights to publish.
