# Recupero website

**Smart scheduling. No cloud. No AI. No subscription.**

This is the source of the Recupero landing page at <https://recupero-app.github.io/website/>. Recupero itself lives in [recupero-app/recupero](https://github.com/recupero-app/recupero), its documentation at <https://recupero-app.github.io/docs/>.

## How the site is built

The site is static and built with [markdown-pages.js](https://github.com/schreibtischhelden/markdown-pages.js), which is included as a git submodule in `lib/markdown-pages/`.

| File | Content |
| :--- | :--- |
| `home.md` | The landing page (HTML in Markdown for the layout) |
| `home-de.md`, `header-de.md`, `footer-de.md` | German translations, shown at `?lang=de` (British English is the default language) |
| `header.md`, `footer.md` | Top bar and footer |
| `index.html` | Page frame; `assets/site.js` makes `home.md` the home page, so this README stays a description of the repository, and sets the languages |
| `assets/site.css` | Layout and Recupero colours on top of the default styles (Pico CSS) |
| `assets/fonts.css`, `assets/fonts/` | Inter and IBM Plex Mono, served from the site itself |
| `assets/images/` | Logo and favicons |

The page loads nothing from other hosts: no web fonts from a CDN, no analytics. The Content Security Policy in `index.html` only allows files from the site itself.

To preview the site locally:

```sh
git clone --recurse-submodules https://github.com/recupero-app/website.git
cd website
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. Any static web server works; opening `index.html` as a file does not, as the browser does not let the page load the Markdown files.

Pushes to `main` are published by the workflow `Pages`. Changes are welcome as pull requests. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) with a scope, for example `feat(home): add a section on releases`.

## Licence

The website is licensed under [Creative Commons Attribution 4.0 International](LICENSE) (CC BY 4.0). The fonts in `assets/fonts/` are licensed under the SIL Open Font License 1.1 ([Inter](assets/fonts/Inter-OFL.txt), [IBM Plex Mono](assets/fonts/IBMPlexMono-OFL.txt)). markdown-pages.js is licensed under the MIT Licence.
