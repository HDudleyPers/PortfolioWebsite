# PortfolioWebsite

Hayden Dudley's personal portfolio. This is currently a plain HTML/CSS website;
Node.js, Next.js, and a build step are not required.

## Preview

In VS Code, open `index.html`, right-click, and select **Open with Live Server**.
Keep the browser open while editing; save a file to refresh the preview.
You can also open `index.html` directly in a browser without live reload.
The homepage is `index.html` at the repository root.
Use Live Server when working with JavaScript modules or fetching data; browsers
restrict those features when pages are opened directly with `file://`.

Alternatively, from the repository root run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000/. Press Ctrl+C in the terminal to stop the server.
This serves static files; refresh the browser after saving changes. Use Live
Server instead if you want automatic reloads. This does not run Python backends.

## Project map

```text
index.html             Homepage
Pages/                 Work, Projects, Resume, and Contact pages
styles/
  global.css           Site-wide variables and base element styles
  components.css       Shared component styles
  pages/               One stylesheet per page
scripts/
  main.js              Shared browser behavior
  pages/               One JavaScript module per page
  components/          Reusable UI and chart rendering helpers
  lib/                 API calls, formatting, and other browser helpers
assets/
  images/              Profile photo and project screenshots
  documents/           Public resume PDF and other downloads
  fonts/               Optional self-hosted fonts
data/                  Public JSON/CSV for browser charts
graphs/                Standalone HTML graphs exported from Python
python/
  notebooks/           Exploratory notebooks
backend/               Reserved for optional future server code
```

Each page already loads `scripts/main.js` and its matching page script using
`type="module"`. Modules run after HTML parsing, and helper files can be imported
as needed. The shared script renders navigation; page scripts are placeholders.
No API calls are implemented. Use `scripts/pages/home.js` for the homepage, with corresponding
scripts for Work, Projects, Resume, and Contact.

Folders include README placeholders so Git preserves them. These files explain
what belongs there; replace or remove the folder notes as the project grows.
Python and backend folders are development source, not browser features. When
configuring hosting, publish only intended public pages and assets. The root
`index.html` is the default homepage. Keep `Pages/`, `styles/`, `scripts/`, and
public asset folders alongside it when publishing.

## Stylesheet structure

Each page loads styles in this order:

1. `styles/global.css`: shared design variables, resets, typography, color themes,
   focus indicators, and reduced-motion preferences.
2. `styles/components.css`: shared containers, navigation, footer, cards, and buttons.
3. `styles/pages/<page>.css`: styles specific to that page.

Change the variables in `global.css` to update colors, fonts, spacing, and content
widths throughout the website. Colors follow the visitor's light/dark preference.
Keep page layout rules in the corresponding page stylesheet, including its media
queries. Prefix page-specific selectors with the page's body class (`.home-page`,
`.work-page`, `.projects-page`, `.resume-page`, or `.contact-page`) to avoid style collisions.

These are ordinary CSS files, not CSS Modules: class names are global. CSS Modules
require a framework/build setup and can be adopted later if migrating to Next.js.

## Pages and shared components

| HTML page | Page stylesheet |
| --- | --- |
| `index.html` | `styles/pages/home.css` |
| `Pages/work.html` | `styles/pages/work.css` |
| `Pages/projects.html` | `styles/pages/projects.css` |
| `Pages/resume.html` | `styles/pages/resume.css` |
| `Pages/contact.html` | `styles/pages/contact.css` |

Add content inside each page's `.page-content` element. Shared `.container`,
`.card`, and `.button` classes are available on every page. Resume-specific print
rules hide the shared navigation and footer when printing.

## Navigation and adding pages

Edit `scripts/navigation.js` to change the header on every page. Entries appear
in array order: Home, Work, Projects, Resume, Contact. Move an entry up or down to
reorder it. To add a page:

1. Copy a secondary page and update its title, description, heading, body class,
   stylesheet link, and page script link.
2. Create its page CSS and JavaScript files if needed.
3. Add `{ label: 'New Page', path: 'Pages/new-page.html' }` to the navigation array
   at the position where it should appear.

Paths in this array are relative to the repository root. JavaScript resolves them
for the current hosting location and marks the active page with `aria-current`.
Preview through a local server because the header uses JavaScript modules.
Browsers cannot reliably discover files on a static host; adding an HTML file
alone does not add it to the menu. Automatic file discovery would need a build
script or server. This explicit list keeps display names and ordering simple.

Header/footer shells remain in each HTML file, but navigation links have one
source in `scripts/navigation.js`. Without JavaScript, the brand link still
returns home and a message explains that navigation requires JavaScript.
