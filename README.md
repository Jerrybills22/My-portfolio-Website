# Jerry Ayayee Portfolio

A lightweight, multi-page portfolio built with plain HTML, CSS, and JavaScript. The pages share a stylesheet and JavaScript modules; no build step or package installation is required.

## Project layout

```text
Jerry Portfolio webpage/
├── index.html             Home page, photo hero, and interactive terminal
├── about.html             Profile, languages, and interests
├── skills.html            Skills rendered from shared data
├── experience.html        Work and education timeline
├── projects.html          Project cards, filters, and PhishShield demo
├── notes.html             Lab notes
├── cv.html                Printable CV
├── contact.html           Contact details and front-end form
├── css/
│   └── style.css          Theme tokens, shared effects, and print rules
├── assets/
│   └── images/            Downloaded local banner and card photos
└── js/
    ├── theme.js           Applies the saved theme before first paint
    ├── data.js            Shared profile and portfolio content
    └── main.js            Shared layout and page-specific behavior
```

## Run the site

The site loads Tailwind CSS, Lucide icons, and fonts from external CDNs, so keep an internet connection available for those features. Page photos, including the home-page hero background, are stored locally under `assets/images/`. Serve the folder over HTTP rather than opening pages as `file://` URLs; browser storage and some APIs behave more reliably on a local server.

1. Open a terminal in this folder.
2. Start Python's built-in web server:

   ```powershell
   py -m http.server 8000
   ```

3. Visit [http://localhost:8000](http://localhost:8000) and open `index.html`.
4. Stop the server with `Ctrl+C` when finished.

No dependencies need to be installed. The Tailwind CDN is convenient for this static prototype; use a production Tailwind build before deploying a production site.

## How the code fits together

Each HTML file contains that page's structure and content. The shared header and footer mount into `#site-header` and `#site-footer`. Every page sets `data-page` on its `<body>`; `js/main.js` reads that value and initializes only the matching page feature.

Scripts are deliberately loaded in this order:

1. `js/theme.js` runs in the document head, applies the saved light/dark/automatic theme, and prevents a theme flash.
2. `js/data.js` defines `window.PORTFOLIO_DATA`, the common content object.
3. `js/main.js` runs after the page markup exists, reads the shared data, mounts shared layout, and initializes page interactions.

The CSS variables at the top of `css/style.css` define the light and dark palettes. The same file also contains motion preferences and the CV's print-only layout.

## Where to make changes

| Change | Edit |
| --- | --- |
| Name, contact details, banner image URLs and alt text, skills, projects, timeline, notes, or navigation | `js/data.js` |
| Page-specific wording, layout, controls, or links | The matching root-level `.html` file |
| Colors, spacing, animations, print appearance, or home hero background | `css/style.css` |
| Theme persistence or automatic day/night schedule | `js/theme.js` and the theme handlers in `js/main.js` |
| Shared navigation, footer, terminal, filters, CV rendering, or contact interactions | `js/main.js` |

Page-only JavaScript is grouped near the bottom of `js/main.js`. Search for the `CURRENT_PAGE` checks to find the block for `home`, `skills`, `experience`, `projects`, `notes`, `cv`, or `contact`.

### Adding or updating content

- **Projects:** add or update an entry in `PORTFOLIO_DATA.projects`. Use a category matching one of the filter buttons in `projects.html`; otherwise the project appears under “All” but has no category filter.
- **Skills, work, education, notes, and CV details:** edit the corresponding arrays in `js/data.js`. The Skills, Experience, Notes, and CV pages render those entries from the shared data.
- **Banner and card photos:** downloaded JPGs live in `assets/images/`; the new skill and project card photos are sourced from Unsplash. Update the matching entry under `PORTFOLIO_DATA.images` for page banners, or the `image` and `imageAlt` fields on a skill or project in `js/data.js` for card photos. The About, Skills, Experience, Projects, Notes, and Contact page backgrounds reuse their topic-matched banner photos; the CV page uses `cv-background.jpg`, which is omitted when printing. Alternative text is stored with each image.
- **Favicon:** the SVG browser-tab icon is `assets/images/favicon.svg` and is linked from each page.
- **Notes:** edit `PORTFOLIO_DATA.notes` in `js/data.js`. Notes can include a `body` array for a full write-up and optional `image` / `imageAlt` fields for an article image.
- **Home hero background:** the landing-page background uses `assets/images/about.jpg`. Change the image URL, overlay, or position in the `.home-hero` rules in `css/style.css`.
- **Text shown only on one page:** edit that page's HTML. Keep image `alt` text meaningful.
- **Navigation:** update `PORTFOLIO_DATA.navItems` in `js/data.js`. The home-page cards and footer links are separate HTML/JavaScript markup and may need a corresponding update.
- **New page:** copy an existing page, give its `<body>` a unique `data-page` value, add a navigation item, and add page-specific behavior in `js/main.js` only if needed. Include the shared CSS and scripts in the same order as the other pages.

## Finding and debugging a problem

1. Reproduce the issue and note which page and action trigger it.
2. Open browser Developer Tools (`F12`). Check **Console** for JavaScript errors and **Network** for failed HTML, CSS, JavaScript, or CDN requests.
3. Check that the page's script and stylesheet paths are relative to the project root and that the browser is loading the expected file.
4. For missing or stale rendered content, verify the page's `data-page`, target element ID, and matching `js/main.js` condition. Confirm `js/data.js` is loaded before `js/main.js`.
5. For visual problems, inspect the element's classes and CSS variables in `css/style.css`; the browser's **Computed** panel shows which rule wins.
6. For theme problems, clear or inspect this site's local storage in Developer Tools under **Application/Storage**, then reload. Theme settings use `jerry_theme_mode` and `jerry_theme_schedule`.
7. Test the affected page at desktop and mobile widths, and test the CV with print preview after changing its layout.

Common symptoms:

- **Page loads without shared navigation or content:** check the Console, script order, `data-page`, and the element IDs expected by `main.js`.
- **Styles or icons are missing:** check the Network panel and internet connection; Tailwind and Lucide are loaded from CDNs.
- **Changes do not appear:** hard-refresh the browser and verify you edited the project copy, not the original blueprint.
- **Theme does not persist:** verify the site is being served over HTTP and that browser storage is enabled.
- **CV prints with extra UI:** check `.no-print` and `.cv-sheet` rules in the `@media print` section of `css/style.css`.

## Current limitations

- The contact form validates fields in the browser and directs visitors to email, but it does **not** send, save, or transmit the message. Connect it to a backend or a trusted form service before relying on it.
- The PhishShield demo uses simple client-side URL heuristics. It is an educational example, not a production phishing detector or a security verdict.
- The downloaded banner photos work offline. Tailwind, Lucide, and Google Fonts remain external resources and require an internet connection.
- The portfolio is static and has no server-side code, database, or automated test suite.
